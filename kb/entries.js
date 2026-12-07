// Public Fix Archive. ANONYMISED ONLY: no client names, addresses, phone numbers, serial numbers or passwords.
// Newest first. Fields: id, date (YYYY-MM-DD), title, device, os, category, symptoms[], cause, fix[], tags[]
window.KB_ENTRIES = [
  {
    id: "2026-12-06-surface-charges-only-to-50-battery-limit",
    date: "2026-12-06",
    title: "Surface only charges to about 50% (UEFI Battery Limit)",
    device: "Microsoft Surface Laptop Go 3",
    os: "Windows 11 Home",
    category: "Battery / Power",
    symptoms: [
      "Battery stops charging at about 49% or 50% and never goes higher",
      "The charger is connected and the charging light or icon shows normal charging",
      "The battery percentage drops at a normal rate on battery power",
      "The battery report (powercfg /batteryreport) shows a healthy battery: full charge capacity close to design capacity and a low cycle count"
    ],
    cause: "The Surface UEFI has a setting called Enable Battery Limit. When it is on, the Surface stops charging at about 50% of battery capacity. It is a setting, not a battery fault. In this case the battery report was healthy and turning the setting off fixed the problem. It is not known why the setting was on.",
    fix: [
      "Make a battery report first. Open Command Prompt and run: powercfg /batteryreport /output \"%USERPROFILE%\\battery-report.html\". Open the file in a browser.",
      "Compare Design capacity and Full charge capacity under Installed batteries. Check the cycle count. If the capacity is close to the design value, the battery is healthy and the limit setting is the likely cause.",
      "Turn the Surface off. Hold Volume-Up and press Power. Release Volume-Up when the Surface logo shows. The UEFI menu opens.",
      "Open Boot configuration, then Advanced Options. Turn off Enable Battery Limit.",
      "Choose Exit, then Restart now.",
      "Charge the Surface with the charger connected. The battery now goes past 50% to 100%.",
      "If the report shows a full charge capacity far below the design capacity, the battery is worn and the limit setting is not the cause."
    ],
    tags: [
      "surface", "surface laptop go 3", "battery limit", "enable battery limit", "charging stuck at 50%",
      "charging 49%", "not charging past 50", "uefi", "battery report", "powercfg", "battery health"
    ]
  },
  {
    id: "2026-11-27-surface-laptop-go-3-no-bootable-os",
    date: "2026-11-27",
    title: "Surface Laptop Go 3: \"Couldn't find a bootable operating system\" (SSD not detected)",
    device: "Microsoft Surface Laptop Go 3",
    os: "Windows 11 Home",
    category: "Boot / Storage",
    symptoms: [
      "Blue screen: \"Couldn't find a bootable operating system\" at every start",
      "Surface UEFI opens, but there is no Windows Boot Manager entry",
      "Hiren's BootCD PE (diskpart > list disk) shows only the USB stick, no internal disk",
      "Linux Mint live USB (lsblk) shows no NVMe drive, and dmesg shows no NVMe lines",
      "Same result after removing and reseating the SSD"
    ],
    cause: "The internal M.2 2230 NVMe SSD failed. No operating system (UEFI, Windows PE or Linux) could see it, and the SSD was not detected in a USB M.2 enclosure on another computer. A replacement SSD was detected in the same slot, which ruled out the slot and the board.",
    fix: [
      "Boot a Windows PE (Hiren's BootCD PE) or Linux live USB and check whether the internal drive appears. In Windows PE run diskpart, then list disk. In Linux run lsblk.",
      "Open the Surface and reseat the SSD. The Laptop Go 3 SSD is user-removable. Note that opening it may void the warranty.",
      "If the drive is still missing, fit a replacement M.2 2230 NVMe SSD. Check that the new drive appears in diskpart (list disk).",
      "Optional: test the old SSD in a USB M.2 2230 enclosure on another computer. If it is not detected there either, treat it as dead.",
      "Go to the Microsoft Surface recovery image page, sign in with a Microsoft account, and enter the Surface serial number. It lists the images for that exact model and edition. Download the newest one.",
      "Make a recovery USB of 32 GB or less, formatted FAT32. Unzip the whole recovery image onto it. This erases the USB.",
      "Turn the Surface off. Plug in the charger and the USB. Hold Volume-Down, press Power, and release Volume-Down at the logo.",
      "Choose Recover from a drive. If it asks for a recovery key, choose Skip this drive. Choose Just remove my files, then Recover.",
      "The Surface restarts into Windows setup. Leave setup for the owner.",
      "If a red bar with an open padlock shows at start, Secure Boot is off (for example after booting a Windows PE USB). Hold Volume-Up and press Power to open UEFI. Go to Security > Secure Boot > Change Configuration, choose Microsoft only, then Exit > Restart now."
    ],
    tags: [
      "surface", "surface laptop go 3", "no bootable operating system", "nvme", "m.2 2230", "ssd failed",
      "recovery image", "recovery usb", "secure boot", "red bar", "uefi", "diskpart", "hiren's bootcd", "windows 11"
    ]
  }
];
