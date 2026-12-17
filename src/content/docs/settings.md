---
title: Settings
description: Choose what controls each OscGoesBrrr device, filter SPS zones, adjust vibration strength, and configure Intiface and VRChat connections.
---

A **link** tells one device what to react to. Open a linked device on **Home** to see its links. The percentage beside each active link shows how much it contributes.

## Device links {#links-how-each-device-is-driven}

Click **Link To...** to add a source. If several links are active, the strongest one wins. For example, two links at 30% and 50% give you 50%. You can turn a link off with its switch without losing its settings.

- **SPS Plugs** and **SPS Sockets** listen to the corresponding parts on *your* avatar. For example, to feel another player’s plug in your socket, choose **SPS Sockets → Plugs**.
- **SPS Touch Zones** respond to contact with a [touch zone](https://vrcfury.com/components/sps-touch-zone/) on your avatar.
- **VRC Avatar Parameter** reads a value from VRChat, such as a menu slider.
- **Constant** sets a minimum vibration while the link is on.
- **System Audio (Unfinished Alpha)** makes vibration respond to audio playing on your PC. This feature is experimental.

## Filter by SPS zone {#restrict-links-to-specific-sps-zones}

A new SPS link listens to every zone of its type. Click **Include** to limit it to specific IDs, or **Exclude** to ignore certain IDs. Exclude wins if an ID appears in both lists.

Choose from the current avatar’s IDs or type one exactly as it appears in OscGoesBrrr. In Unity, the corresponding VRCFury field is **ID sent to OGB**. Slashes in an ID become underscores. [Example with two devices](/guides/#two-devices)

## Movement, proximity, and players {#control-what-can-trigger-a-link}

Each row is a different kind of contact. Choose **My Own**, **Other Players**, or both. Plug against plug and socket against socket only work with other players. Which contacts your avatar sends depends on [its SPS setup](https://vrcfury.com/sps/haptics/).

- **Off** ignores that kind of contact.
- **Movement** responds to speed. If VRChat doesn’t supply a speed, OscGoesBrrr measures how quickly the input changes.
- **Proximity** responds to how close the contact is. For a plug in a socket, it follows depth relative to the plug’s length, even when the plug is still.

New links default to **Other Players**. They use **Proximity** for plug and socket pairs and **Movement** for other contacts. [Testing by yourself?](/getting-started/#6-youre-done)

## Mutators {#mutators}

Open a link and click **Add Mutator**. When you use both, **Dead Zone** applies first, regardless of the order shown.

- **Dead Zone** removes weak inputs and spreads the remaining range over 0% to 100%. With a 20% dead zone, an input of 20% or less gives no vibration and 60% becomes 50%.
- **Scale** multiplies the result. With **Scale** at 50%, that 50% becomes 25%. The final device output can’t exceed 100%.

## Idle vibration {#idle-vibration}

Add **Link To... → Constant** and set a low level. Stronger links take over while active. Turn off **Constant** if you want the device to stop between contacts.

## Avatar parameters {#bind-to-avatar-parameters}

Choose **Link To... → VRC Avatar Parameter** and enter the exact parameter name from **Avatar Debugger**. For a slider, `0` is off and `1` is full strength. A boolean toggle sends `0` or `1`. [Set up a menu slider](/guides/#slider)

## Linear devices {#linear}

If your device offers both **Oscillation** and **Absolute Position**, choose **Absolute Position** to follow depth. A linear actuator uses plug and socket depth, so there’s an on/off switch in place of the movement controls. Hand touches, touch zones, constant vibration, and system audio don’t drive linear motion.

On supported devices, **Advanced Stroker Settings** lets you set the travel limits, maximum velocity and acceleration, duration multiplier, resting position, and time before returning to rest.

## Intiface settings {#intiface-settings}

**Use mDNS** discovers a server on your network. To enter a **Server Address** manually, turn off **Use mDNS**. Use the address shown in Intiface Central on your phone, or `ws://localhost:12345` for a server on the same PC using the default port. [Connection help](/troubleshooting/#intiface)

## VRChat settings {#vrchat-settings}

Expand **VRChat → Advanced VRChat Settings**. Most setups can keep the defaults.

- **Use OSCQuery** helps multiple OSC apps connect to VRChat at the same time.
- **Expose Max Level as an Avatar Parameter** sends the highest device level back to a parameter on your avatar. Leave it empty to send nothing.
- **VRChat Config Directory** overrides automatic detection of VRChat’s configuration folder.
- **OSC Proxy** forwards raw OSC packets to another app. Click **Add target** and enter its listening address as `IP:port`. Only forward to apps you trust.

![Advanced VRChat Settings with OSCQuery on, optional fields empty, and no proxy targets](/img/advanced.png)
