---
title: Device Guides
description: Set up a tail touch zone, split feedback between two devices, adjust strength, or control vibration with a VRChat menu slider.
---

Each device has its own links. These examples start with a [linked device](/getting-started/#5-link-your-devices) on the **Home** screen.

## Feel touches on your tail {#one-zone}

Suppose your avatar has an [SPS Touch Zone](https://vrcfury.com/components/sps-touch-zone/) named `Tail`. You want the device to respond when someone rests a hand on your tail, even if their hand stays still.

1. Expand your device and open **SPS Touch Zones**. If you removed that link, add it back with **Link To...**.
2. Click **Include** and select `Tail`. Use your avatar’s actual zone ID if it’s different.
3. Choose **Proximity** and **Other Players**. Enable **My Own** too if you want to try it with your own hand.
4. Choose **Add Mutator → Scale** and set it to 50% for a gentler response.

![Touch zone link filtered to Tail, with Proximity, My Own, Other Players, and 50% Scale selected](/img/filter.png)

If you want **only** tail touches, switch off the other links on that device. An Include filter only affects the link you’re editing.

## Split feedback between two devices {#two-devices}

To feel ear touches on one device and tail touches on another, give each device its own **SPS Touch Zones** link.

- On the first device, include both `LeftEar` and `RightEar`.
- On the second, include just `Tail`.

Use the IDs from your avatar. If a device still reacts to every touch, check for a second link with an empty Include list. You can also [filter plugs and sockets](/settings/#restrict-links-to-specific-sps-zones) this way.

## Reduce weak or constant vibrations {#strength}

Open the active link. If it shows a small percentage when you’re barely touching a zone, choose **Add Mutator → Dead Zone**. Set it just above that percentage. If strong contacts feel too intense, lower **Scale** instead.

If the device keeps vibrating when you move away, check for a **Constant** link. [How the levels are calculated](/settings/#mutators)

## Control vibration with a menu slider {#slider}

For a manual control that works without SPS, use a radial menu slider on your avatar that writes to a float parameter.

1. Open **Avatar Debugger** in OscGoesBrrr. Move the slider in VRChat and find the parameter whose value changes from `0` to `1`.
2. On **Home**, expand your device and choose **Link To... → VRC Avatar Parameter**.
3. Enter the parameter name exactly as shown, including any prefix. Move the slider again and watch the percentage on the link.

Other links can still raise the output above your slider setting. Turn them off if you want the slider to have full control.
