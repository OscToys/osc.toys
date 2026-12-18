---
title: Device Guides
description: Test a device, tune SPS feedback, try system audio, and connect vibration to VRChat controls and animations.
---

Each device has its own links. These examples start with a [linked device](/getting-started/#5-link-your-devices) on the **Home** screen.

## Test vibration without VRChat {#test-device}

1. Expand your device and switch off its other links. Leave the device itself on.
2. Choose **Link To... → Constant**. Vibration starts immediately at 10%. If you don’t feel it, slowly raise the level.
3. Switch off **Constant** when you’re done and turn your usual links back on.

If the device doesn’t vibrate, [check its connection to Intiface Central](/troubleshooting/#device).

## Feel only penetration {#penetration}

To feel how deep another player’s plug is in your socket, keep only **SPS Sockets** enabled on the device.

1. Open **SPS Sockets**. In the **Plugs** row, keep **Proximity** and **Other Players** selected.
2. Set **Hands / Feet / Head** and **Sockets** to **Off**.

If you wear the plug, keep only **SPS Plugs** enabled instead. Use **Proximity** and **Other Players** in the **Sockets** row and turn the other rows off.

## Feel touches on your tail {#one-zone}

Suppose your avatar has an [SPS Touch Zone](https://vrcfury.com/components/sps-touch-zone/) named `Tail`. You want the device to respond when another player strokes your tail.

1. Expand your device and open **SPS Touch Zones**. If you removed that link, add it back with **Link To...**.
2. Click **Include** and select `Tail`. Use your avatar’s actual zone ID if it’s different.
3. Keep the defaults of **Movement** and **Other Players**. Leave **My Own** off so you don’t trigger the device yourself.
4. Choose **Add Mutator → Scale** and set it to 50% for a gentler response.

![Tail touch zone with Movement and Other Players selected, My Own off, and Scale at 50%](/img/filter.png)

If you want the vibration to continue while someone rests a hand on your tail, switch to **Proximity**.

If you want **only** tail touches, switch off the other links on that device. An Include filter only affects the link you’re editing.

## Give each zone a different strength {#zone-strength}

To feel ear touches more gently than tail touches on the same device, use two **SPS Touch Zones** links.

1. On the existing link, **Include** only `LeftEar` and `RightEar`. Choose **Add Mutator → Scale** and set it to 30%.
2. Choose **Link To... → SPS Touch Zones**. On this second link, **Include** only `Tail` and leave it at full strength.

Use your avatar’s zone IDs. If the ears still feel too strong, check for an unfiltered link. The strongest active link wins.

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

## Vibrate to music {#audio}

**System Audio is experimental.** The device can vibrate well after each beat, so it may feel out of sync with the music. Voices, notifications, and other sounds playing on your PC can trigger it too.

1. Pause playback and choose **Link To... → System Audio (Unfinished Alpha)**.
2. Open the link and choose **Add Mutator → Scale**. Start low, then play music and adjust the strength.
3. Switch off the audio link when you’re done.

## Make your avatar react to vibration {#vibration-animation}

For most effects, use [SPS depth animations](https://vrcfury.com/sps/animations/). They follow insertion depth even when your device is off. Use OscGoesBrrr only if the effect should follow vibration strength itself, like a light that gets brighter as vibration increases.

1. In Unity, add a Float parameter such as `Vibration` to your avatar’s expression parameters and FX Animator.
2. Use it in a 1D blend tree. For example, blend from a light that’s off at `0` to full brightness at `1`. Upload the avatar and switch to it in VRChat.
3. In OscGoesBrrr, open **VRChat → Advanced VRChat Settings**. Enter `Vibration` in **Expose Max Level as an Avatar Parameter**.

OscGoesBrrr sends the highest output level across all devices. You can [test the effect with a Constant link](#test-device).

## Follow depth with a linear device {#linear}

1. Expand your device. If it offers **Oscillation** and **Absolute Position**, choose **Absolute Position**.
2. Open **Advanced Stroker Settings**. **Min Position** and **Max Position** set the travel range from `0` to `1`. For example, try `0.3` and `0.7` for a shorter stroke.
3. Set **Resting Position** separately, for example to `0.5`. It can fall outside the travel range. **Resting Time** sets how many seconds without input pass before the device moves there.
4. For your socket, turn on **SPS Sockets → Plugs**. For your plug, turn on **SPS Plugs → Sockets**.

Linear motion follows depth. Hand touches, touch zones, **Constant**, and **System Audio** won’t move it.
