# ElevenLabs · Audition a voice sample

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L347) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L394)

**给参与者的任务**　导演要比较两位旁白在最后一个词前的停顿。选好后再听听另一位，把最终选定的完整录音交给剪辑师。

## 声音试听选型 · User decision

A producer is casting two narrators against the same final phrase and needs the voices aligned in time.

**体验目标**　浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

## Journey · 操作路径

**试走路径**　跳到尾句，交替试听 June 与 Rowan，核对切换前后时间，再回到第八秒。

`Jump to final phrase` → `June` → `Rowan` → `Return to 00:08`

After **Rowan** look for `Rowan · 00:16` · After **Return to 00:08** look for `00:08`.

## Transfer and evaluation · 迁移与验证

Give the producer the same script and two takes in either order. Count manual seeks, lines heard only in part and wrong-file downloads. Check whether the producer can name the chosen voice before downloading. If the highlight leads them to expect a four-second export, label the download as a full take and test again.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　With playback paused at 00:08, focus the [waveform](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/elevenlabs/DESIGN.md) and press Right twice. Switch narrators and check that the clock and slider both retain 8.2 seconds. In the UX version, jump to the final phrase and choose **Return to 00:08.2**. Comparing timings across different scripts requires independent playheads.

暂停在第 8 秒，聚焦波形并按两次右方向键。切换旁白后，时间和滑块都应保留在 8.2 秒。增强版跳到尾句后可用 **Return to 00:08.2** 回到原位。自然语速的录音要分别标注句子边界，跨音色切换按句子和句内进度定位。没有可靠锚点时保留独立播放位置，停用自动对听。

## Design preservation · 视觉保护

Soft photographic gradients distinguish voices on an off-white canvas. The waveform card provides a natural playback target.

Follow the script on the waveform. Play a line in both voices, then pick a full take independently of the current preview.

**Trade-off** — Separate players let two readings overlap. A shared ruler works here because both recordings use the same sentence boundaries.

See the [local DESIGN.md](DESIGN.md) for waveform focus, timing precision, cue highlights and playback states.

## Position feedback · 定位反馈

Both versions use a 0.1-second step. After a manual seek or pause, the waveform slider, time label and accessible value agree to the last completed tenth. Keep the exact playback position when switching narrators or returning from the final phrase. During playback, update the time and accessible value once per second. A keyboard step starts from the moving playhead. Seeking to the end stops playback. Press Play to restart.

两版均以 0.1 秒为调整步长。定位或暂停后，滑块、时间文字和无障碍读数统一到已过去的十分之一秒，避免提前显示下一句。切换旁白或从尾句返回时保留实际位置。正常播放按整秒更新读数，方向键从当前播放位置微调。定位到结尾时停止，主动按播放键才从头播放。

## One audible voice

Play the selected line twice, once per narrator. Keep the download tied to the producer’s pick while they audition the other voice.

The producer has stopped at 00:08, the third line. In both versions Play continues the scene, Back to start restores the opening and the waveform accepts arrow keys. A voice change preserves the current time. Leave playback paused until requested. Show retry instructions on playback failure and keep the saved choice.

**交互取舍**　点选台词即可依次对听两位旁白。切换试听时，下载目标始终跟随已选定的声音。

- **Listen** — Both takes share the original five-line script. Each four-second cue begins in a gap between sentences. The waveform uses measured peaks. Neither hovering nor moving keyboard focus starts playback.
- **Compare** — Select a line to move the playhead. Highlight its interval and name the playback order beside **Compare line**. Play one full cue, switch once, then pause at the original cue. Pause retains the pass. Stop returns to the cue. A manual seek or narrator change cancels the sequence.
- **Return** — **Jump to final phrase** keeps the prior position. Restore that point in the current voice, even after a comparison. Opening direction notes pauses playback.
- **Choose** — In DESIGN.md the download follows the preview. In DESIGN.md + UX.md, reveal the download after a deliberate pick. Keep both candidates available, name the selected narrator on the download and allow deselection. The file is always the entire 20-second MP3. Reloading clears the choice.

## Acceptance

From 00:08, press Right twice and check 00:08.1 and 00:08.2 against the slider's accessible text. Switch voices, jump to the final phrase and return to 00:08.2. Step across the four-second boundary, test Home and End, then repeat on a touch screen. Verify actual speech with a screen reader separately.

Pick June, compare the last line starting with Rowan, then download. Both voices should play in sequence and the file should contain June’s entire take.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#elevenlabs`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **June** and check for **June · 00:08**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to final phrase**. Look for **00:16**.
3. Use **Compare line 5** and listen through both readings. Use **Return to 00:08** and verify that the third line is highlighted again.
4. Choose **Pick June**, switch the player to Rowan and download June. Check the full file against the [embedded MP3](../../../examples/gallery/elevenlabs-audio.js). Repeat with a keyboard and a phone. The [browser checks](../../../tests/elevenlabs.mjs) cover playback and file selection. Judge phrasing by ear.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-elevenlabs) · [Profile](../../../profiles/ai/elevenlabs.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
