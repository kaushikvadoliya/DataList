#!/bin/bash
# Script to fix adb device connection issue

# Kill the adb server
aadb kill-server

# Start the adb server
adb start-server

# List connected devices
adb devices

# Restart the emulator (optional, uncomment if needed)
# emulator -avd <your_avd_name> &

# Forward the port for React Native dev server
adb reverse tcp:8081 tcp:8081