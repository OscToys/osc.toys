---
title: 設定一覧
description: デバイスごとのリンク、SPS ゾーンの絞り込み、振動の強さ、Intiface と VRChat の接続設定について。
---

**リンク**は、デバイスが何に反応するかを決める設定です。**Home** でリンク済みのデバイスを開くと、リンクの一覧が表示されます。反応しているリンクの横には出力の強さがパーセントで表示されます。

## デバイスのリンク {#links-how-each-device-is-driven}

**Link To...** から入力を追加できます。複数のリンクが同時に反応した場合は、一番強い値が使われます。たとえば 30% と 50% なら出力は 50% です。スイッチでリンクをオフにしても設定は残ります。

- **SPS Plugs** と **SPS Sockets** は、**自分のアバター**のプラグとソケットに対応します。たとえば自分のソケットに相手のプラグが入ったときに反応させるには、**SPS Sockets → Plugs** を選びます。
- **SPS Touch Zones** は、自分のアバターの [タッチゾーン](https://vrcfury.com/ja/components/sps-touch-zone/) に触れると反応します。
- **VRC Avatar Parameter** はメニューのスライダーなど、VRChat のパラメーターの値を読み取ります。
- **Constant** はリンクがオンの間、振動の強さに下限を設けます。
- **System Audio (Unfinished Alpha)** は PC で再生中の音に合わせて振動する実験的な機能です。

## SPS ゾーンを絞り込む {#restrict-links-to-specific-sps-zones}

初期設定では、同じ種類のすべてのゾーンに反応します。対象を限定するには **Include**、特定の ID を除外するには **Exclude** を使います。両方に同じ ID がある場合は **Exclude** が優先されます。

現在のアバターの一覧から ID を選ぶか、OscGoesBrrr に表示されるとおりに入力します。Unity では VRCFury の **OGB に送信する ID** に相当します。ID 内のスラッシュはアンダースコアに置き換わります。[デバイスを 2 台使う例](/ja/guides/#two-devices)

## 動き、近さ、相手の選択 {#control-what-can-trigger-a-link}

接触の種類ごとに **My Own**（自分）、**Other Players**（他のプレイヤー）、または両方を選べます。プラグ同士やソケット同士の接触は相手が他のプレイヤーの場合のみ有効です。検出できる接触は [アバターの SPS 設定](https://vrcfury.com/ja/sps/haptics/) によって異なります。

- **Off** はその種類の接触を無視します。
- **Movement** は動く速さに反応します。VRChat から速度を取得できない場合は、入力値の変化から速さを求めます。
- **Proximity** は接触の近さに反応します。プラグとソケットの組み合わせでは、プラグの全長に対してどれだけ深く入っているかで強さが決まります。動きを止めても反応が続きます。

初期設定では **Other Players** のみが選択され、プラグとソケットの組み合わせには **Proximity**、その他の接触には **Movement** が使われます。[一人でテストする方法](/ja/getting-started/#6-youre-done)

## 強さの調整（Mutators） {#mutators}

リンクを開いて **Add Mutator** をクリックします。両方を使用する場合は、表示順にかかわらず **Dead Zone** が先に適用されます。

- **Dead Zone** は弱い入力を無視し、残りの範囲を 0% から 100% に引き伸ばします。20% に設定すると、入力が 20% 以下なら振動せず、60% なら 50% になります。
- **Scale** はその結果に倍率を掛けます。上の例で **Scale** を 50% にすると、出力は 25% です。デバイスへの最終出力は 100% が上限です。

## 待機中の振動 {#idle-vibration}

**Link To... → Constant** で弱い振動を設定します。他のリンクがそれより強く反応すると、そちらが優先されます。触れていない間は振動を止めたい場合、**Constant** をオフにします。

## アバターのパラメーター {#bind-to-avatar-parameters}

**Link To... → VRC Avatar Parameter** を選び、**Avatar Debugger** に表示されるパラメーター名を正確に入力します。スライダーなら `0` で停止、`1` で最大出力になります。Bool 型のトグルではオフが `0`、オンが `1` です。[メニューのスライダーで操作する例](/ja/guides/#slider)

## リニアデバイス {#linear}

**Oscillation** と **Absolute Position** を切り替えられる機種で深さに追従させるには、**Absolute Position** を選びます。リニアアクチュエーターはプラグがソケットに入った深さを使うため、動きの設定の代わりにオン・オフのスイッチが表示されます。手での接触、タッチゾーン、一定の振動、システム音声では作動しません。

対応機種では **Advanced Stroker Settings** で可動範囲、最高速度、最大加速度、動作時間の倍率、待機位置、待機位置に戻るまでの時間を設定できます。

## Intiface の設定 {#intiface-settings}

**Use mDNS** は同じネットワーク上のサーバーを自動検出します。**Server Address** を手動で入力するには **Use mDNS** をオフにします。スマートフォンなら Intiface Central に表示されるアドレス、同じ PC で既定のポートを使う場合は `ws://localhost:12345` を指定します。[接続できない場合](/ja/troubleshooting/#intiface)

## VRChat の設定 {#vrchat-settings}

**VRChat → Advanced VRChat Settings** から変更できます。通常は初期設定のままで使えます。

- **Use OSCQuery** を使うと、複数の OSC アプリから同時に VRChat に接続しやすくなります。
- **Expose Max Level as an Avatar Parameter** は、全デバイスの中で最も高い出力値をアバターのパラメーターに送ります。空欄なら送信しません。
- **VRChat Config Directory** では、VRChat の設定フォルダーを自動検出できない場合に場所を指定できます。
- **OSC Proxy** は受信した OSC パケットをそのまま別のアプリに転送します。**Add target** で受信先を `IP:ポート番号` の形式で入力します。信頼できるアプリにのみ転送してください。

![Advanced VRChat Settings の初期状態。OSCQuery はオンで、任意項目は空欄、転送先は未設定](/img/advanced.png)
