#!/bin/bash

# VPN Genius Server Installation Script
# Automated setup for Ubuntu 20.04/22.04+
# Author: VPN Genius (AI Assistant)

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

echo -e "${GREEN}Deploying VPN Genius Server Node...${NC}"

# Check for root
if [ "$EUID" -ne 0 ]; then 
  echo -e "${RED}Please run as root${NC}"
  exit 1
fi

# Update system
echo "Updating system..."
apt-get update && apt-get upgrade -y

# Install WireGuard and necessary tools
echo "Installing WireGuard..."
apt-get install -y wireguard qrencode iptables

# Generate Server Keys
echo "Generating Keys..."
mkdir -p /etc/wireguard
cd /etc/wireguard
wg genkey | tee privatekey | wg pubkey > publickey
SERVER_PRIV_KEY=$(cat privatekey)
SERVER_PUB_KEY=$(cat publickey)

# Get public IP
SERVER_IP=$(curl -s https://api.ipify.org)

# Configure IP Forwarding
echo "Enabling IP Forwarding..."
echo "net.ipv4.ip_forward=1" >> /etc/sysctl.conf
sysctl -p

# Create WireGuard Config (wg0)
echo "Creating wg0.conf..."
cat <<EOF > /etc/wireguard/wg0.conf
[Interface]
Address = 10.0.0.1/24
SaveConfig = true
ListenPort = 51820
PrivateKey = $SERVER_PRIV_KEY
PostUp = iptables -A FORWARD -i %i -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i %i -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE
EOF

# Start WireGuard
echo "Starting WireGuard..."
systemctl enable wg-quick@wg0
systemctl start wg-quick@wg0

# Create first peer client
echo "Creating first client: VPN-Genius-User1..."
CLIENT_PRIV_KEY=$(wg genkey)
CLIENT_PUB_KEY=$(echo "$CLIENT_PRIV_KEY" | wg pubkey)
CLIENT_ADDR="10.0.0.2"

# Add peer to server
wg set wg0 peer "$CLIENT_PUB_KEY" allowed-ips "$CLIENT_ADDR/32"

# Save Client Config
cat <<EOF > ~/vpngenius-client.conf
[Interface]
PrivateKey = $CLIENT_PRIV_KEY
Address = $CLIENT_ADDR/24
DNS = 1.1.1.1

[Peer]
PublicKey = $SERVER_PUB_KEY
Endpoint = $SERVER_IP:51820
AllowedIPs = 0.0.0.0/0
PersistentKeepalive = 25
EOF

echo -e "${GREEN}VPN Genius Server Deployment Successful!${NC}"
echo "------------------------------------------------"
echo "Client Config saved at ~/vpngenius-client.conf"
echo "You can view the QR code for mobile by running: "
echo "qrencode -t ansiutf8 < ~/vpngenius-client.conf"
echo "------------------------------------------------"
