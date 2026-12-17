---
title: Troubleshooting
description: Fix Intiface discovery, missing devices, VRChat OSC errors, missing SPS zones, and links stuck at zero.
next: false
---

On **Home**, click **Intiface** or **VRChat** if the row shows a warning or error. If neither row shows an icon, [check the percentage beside the link](#zero).

## Intiface stays red {#intiface}

Make sure the server is running in Intiface Central. If you’re using a phone, connect it to the same network as your PC. Guest Wi-Fi often blocks connections between devices.

1. In OscGoesBrrr, open **Intiface** and turn off **Use mDNS**.
2. Copy the WebSocket address shown in Intiface Central into **Server Address**, including `ws://` and the port. On a phone, use its network address. `localhost` points to the PC running OscGoesBrrr.
3. If the manual address works, you can leave it in place. If your network blocks direct connections, [run Intiface on your PC](/getting-started/#or-option-b-intiface-on-your-desktop).

## Intiface is yellow or my device is missing {#device}

Yellow means OscGoesBrrr can reach the server. Check the device list **in Intiface Central** first.

- **Missing there too?** Close any other app using the device, check Bluetooth permissions, turn the device on, and scan again. See the [Intiface Central documentation](https://intiface.com/docs/intiface-central/) for device setup.
- **Listed in Intiface?** Check that OscGoesBrrr is connected to that same server, especially if Intiface is open on both your phone and PC. Look for **Link** next to the device on **Home**.

## VRChat isn’t sending data {#osc}

Join a world, enable **Options → OSC → Enabled** in the Action Menu, and set **Logging** to **Full**. Open **VRChat → Diagnostics** in OscGoesBrrr to check the OSC connection.

If VRChat reports that OSC failed to start, close other OSC apps and restart VRChat. If only OSCQuery discovery fails, try turning off **Use OSCQuery** under [Advanced VRChat Settings](/settings/#vrchat-settings) with other OSC apps closed.

## No SPS zones or haptics disabled {#zones}

Try the [public test avatar](/getting-started/#1-setup-your-vrchat-avatar). If its zones appear, check the original avatar.

- **Haptics disabled** means the avatar was built with haptics turned off. In Unity, enable **Tools → VRCFury → Settings → Enable SPS Haptics**, then rebuild and upload the avatar. For an avatar you can’t edit, the creator needs to do this.
- **No SPS zones** can mean the avatar has no SPS parts or uses an older setup. Check [SPS haptics](https://vrcfury.com/sps/haptics/) or [upgrade the old parts](https://vrcfury.com/sps/upgrade/).

## My link stays at zero {#zero}

- **Testing alone?** Turn on **Avatar/Item Self Interact** in VRChat and **My Own** in the specific row you’re testing. [See the solo test](/getting-started/#6-youre-done).
- **Only some people work?** Check **Pause Avatar/Item Interactions** and **Users Allowed to Interact**. For older light-based setups, also check **Pixel Light Count** and whether your shield settings allow **Lights & Particles** for that player.
- **Only one zone fails?** Check that the part is on in the Expressions menu, the link is enabled, and [the filter](/settings/#restrict-links-to-specific-sps-zones) matches its current ID. A plain SPS ring won’t detect hand touches.
- **Stops when you hold still?** Change **Movement** to **Proximity**. A linear actuator needs depth input. It ignores hand touches.

Open **Avatar Debugger** and look for values starting with `OGB/` that change when you touch the avatar. If they change but the link stays at zero, check its player selection, **Dead Zone**, and **Scale**.

## The percentage changes but there’s no vibration {#output}

Check the device switch on **Home**. On a vibrating device, add a temporary **Constant** link at a low level. It can start the device immediately. Turn it off after the test.

If that works, the device connection is fine. Check the [strength of the SPS link](/guides/#strength). If it doesn’t, reconnect the device in Intiface Central and check **Debug Logs** in OscGoesBrrr for device errors.

[Get help on Discord](https://osc.toys/discord)
