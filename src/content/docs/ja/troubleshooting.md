---
title: トラブルシューティング
description: Intiface の検出、デバイスの接続、VRChat の OSC エラー、SPS ゾーンが見つからない場合や出力が 0 のままの場合の対処法。
next: false
---

**Home** で **Intiface** または **VRChat** の横に警告やエラーのアイコンが表示されたら、その行をクリックして詳細を確認します。どちらにもアイコンがなければ、[リンクの横のパーセント表示](#zero) を確認します。

## Intiface が赤のまま {#intiface}

Intiface Central のサーバーが起動しているか確認します。スマートフォンを使う場合は PC と同じネットワークに接続してください。ゲスト用 Wi-Fi では端末同士の通信が制限されていることがあります。

1. OscGoesBrrr の **Intiface** を開き、**Use mDNS** をオフにします。
2. Intiface Central に表示される WebSocket アドレスを、`ws://` とポート番号も含めて **Server Address** に入力します。スマートフォンの場合は端末のネットワークアドレスを使います。`localhost` は OscGoesBrrr が動いている PC を指します。
3. 手動で接続できたら、そのまま使えます。端末同士で通信できない環境では [PC 版 Intiface](/ja/getting-started/#or-option-b-intiface-on-your-desktop) を使ってください。

## Intiface が黄色、またはデバイスが見つからない {#device}

黄色ならサーバーへの接続はできています。まず **Intiface Central 側**のデバイス一覧を確認します。

- **Intiface にも表示されない場合**は、デバイスを使用中の他のアプリを閉じ、Bluetooth のアクセス許可を確認します。デバイスの電源を入れて再度スキャンしてください。詳しくは [Intiface Central のドキュメント](https://intiface.com/docs/intiface-central/) をご覧ください。
- **Intiface に表示される場合**は、OscGoesBrrr がそのサーバーに接続しているか確認します。特にスマートフォンと PC の両方で Intiface を開いている場合は接続先に注意してください。**Home** でデバイスの横に **Link** があるか確認します。

## VRChat からデータが届かない {#osc}

ワールドに入り、アクションメニューの **Options → OSC → Enabled** をオンにして、**Logging** を **Full** に設定します。OscGoesBrrr の **VRChat → Diagnostics** で OSC の接続状況を確認できます。

VRChat で OSC の起動に失敗したと表示されたら、他の OSC アプリを閉じて VRChat を再起動します。OSCQuery の検出だけに失敗する場合は、他の OSC アプリを閉じた状態で [Advanced VRChat Settings](/ja/settings/#vrchat-settings) の **Use OSCQuery** をオフにしてみてください。

## SPS ゾーンが見つからない、または触覚機能が無効と表示される {#zones}

[公開テストアバター](/ja/getting-started/#1-setup-your-vrchat-avatar) に着替えてみてください。ゾーンが表示されたら、元のアバターの設定を確認します。

- **Haptics disabled** は、触覚機能を無効にした状態でアバターがビルドされたという意味です。Unity で **Tools → VRCFury → 設定 → SPS ハプティクスを有効にする** をオンにし、再ビルドしてアップロードします。編集できないアバターの場合は作者に依頼してください。
- **No SPS zones** と表示される場合、アバターに SPS パーツがないか、古い設定のままになっている可能性があります。[SPS の触覚機能](https://vrcfury.com/ja/sps/haptics/) や [古いパーツの更新方法](https://vrcfury.com/ja/sps/upgrade/) を確認してください。

## リンクの出力が 0 のまま {#zero}

- **一人で試している場合**は、VRChat の **Avatar/Item Self Interact** と、試したい接触の行の **My Own** をオンにします。[一人でテストする方法](/ja/getting-started/#6-youre-done)
- **特定の相手にだけ反応しない場合**は、**Pause Avatar/Item Interactions** と **Users Allowed to Interact** を確認します。ライトを使う古い方式では、**Pixel Light Count** と相手のシールド設定で **Lights & Particles** が許可されているかも確認してください。
- **特定のゾーンだけ反応しない場合**は、表情メニューでパーツがオンになっているか、リンクが有効か、[フィルター](/ja/settings/#restrict-links-to-specific-sps-zones) が現在の ID と一致するかを確認します。通常の SPS リングは手で触れても反応しません。
- **動きを止めると振動が止まる場合**は、**Movement** を **Proximity** に変更します。リニアアクチュエーターは深さに反応するため、手で触れても作動しません。

**Avatar Debugger** を開き、アバターに触れたときに `OGB/` で始まる値が変化するか確認します。値が変わるのにリンクの出力が 0 のままなら、対象プレイヤーの選択、**Dead Zone**、**Scale** を確認してください。

## パーセント表示は変わるのに振動しない {#output}

**Home** でデバイスのスイッチを確認します。振動する機種なら、テスト用に **Constant** リンクを低い出力で追加してみてください。追加するとすぐに振動することがあります。テストが終わったらオフにしてください。

振動すればデバイスの接続は正常です。[SPS リンクの強さ](/ja/guides/#strength) を確認してください。振動しない場合は、Intiface Central でデバイスを接続し直し、OscGoesBrrr の **Debug Logs** でデバイスのエラーを確認します。

[Discord で相談する](https://osc.toys/discord)
