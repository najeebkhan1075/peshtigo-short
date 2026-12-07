# Sultana Steamboat - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,114,050 samples = 64.876 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.3 LU, max momentary -8.8 LUFS, max short-term -12.3 LUFS
- Stems: voice -13.4 LUFS, music -24.7 LUFS, sfx -28.9 LUFS (voice gain +5.53 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 6.14 dB, active (>0.1 dB) on 21.62 % of samples, >0.5 dB on 10.28 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.2 LUFS
  Loudness range:
    LRA:         2.4 LU
    Threshold: -34.3 LUFS
    LRA low:   -15.4 LUFS
    LRA high:  -13.0 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-6.13 | -13.3 | -22.8 | -42.8 | -22.8 | 9.5 | 10.0 | 6.4 |
| setting | 6.13-14.96 | -13.4 | -23.9 | -30.6 | -23.3 | 9.9 | 9.2 | 4.5 |
| action | 14.96-24.70 | -13.6 | -24.3 | -39.1 | -24.5 | 10.9 | 13.3 | 6.1 |
| burst (dropout) | 24.70-35.05 | -12.6 | -24.5 | -26.6 | -22.8 | 10.2 | 10.3 | 5.1 |
| return | 35.05-46.34 | -14.0 | -26.0 | -30.8 | -25.1 | 11.1 | 10.5 | 5.8 |
| bowl | 46.34-48.71 | -15.0 | -26.5 | -30.1 | -25.0 | 10.0 | 10.5 | 3.0 |
| consequence | 48.71-57.92 | -14.4 | -24.9 | -42.6 | -24.8 | 10.4 | 10.3 | 4.2 |
| callback | 57.92-64.88 | -14.3 | -26.0 | -38.8 | -26.6 | 12.4 | 22.8 | 11.1 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -11.1, setting -7.9, action -6.4, return -9.3, bowl -9.4, consequence -8.8, callback -5.7, dropout -6.4.

Rides (music only, dB): 5.90-6.50 s -3.0, 23.70-24.30 s -4.0, 58.20-59.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.4 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | forest town air: breeze, river, distant birds (hook-setting) | -29 | -29.0 | -42.4 | +0.00 |
| 2 | 6.133 | 184.0 | family_murmur | dock crowd murmur | -10 | -16.0 | -29.6 | +0.00 |
| 3 | 14.962 | 448.9 | warning_clank | waiting ship: metal clank on dock | -7 | -13.0 | -26.4 | +0.00 |
| 4 | 24.704 | 741.1 | amb_blast (bed, integrated) | firestorm rumble bed | -18 | -18.0 | -31.4 | +0.00 |
| 5 | 27.150 | 814.5 | fall_whistle | smoke/fire whoosh below deck | -6 | -12.0 | -25.4 | +0.00 |
| 6 | 27.150 | 814.5 | impact_boom | FIRESTORM: deep boom, then quiet | -4 | -10.0 | -23.4 | +0.00 |
| 7 | 27.150 | 814.5 | release_clank | firestorm wall: deep boom + debris | -3 | -9.0 | -22.4 | +0.00 |
| 8 | 31.155 | 934.7 | exploded_hit | second blast debris thud | -6 | -12.0 | -25.4 | +0.00 |
| 9 | 35.054 | 1051.6 | amb_farm2 (bed, integrated) | quiet river returns (deadpan-analogy-callback) | -30 | -30.0 | -43.4 | +0.00 |
| 10 | 35.054 | 1051.6 | doors_smash | firefighters water rush | -5 | -11.0 | -24.4 | +0.00 |
| 11 | 35.054 | 1051.6 | house_wreck | debris rain across docks | -5 | -11.0 | -24.4 | +0.00 |
| 12 | 38.715 | 1161.5 | chickens_gone | hushed dock murmur | -13 | -19.0 | -32.8 | +0.00 |
| 13 | 38.915 | 1167.5 | groans | quiet groans on 'Unluckily...' | -14 | -20.0 | -33.8 | +0.00 |
| 14 | 40.923 | 1227.7 | cat_bell | campfire: soft crackle clink | -16 | -22.0 | -35.4 | +0.20 |
| 15 | 40.923 | 1227.7 | squeeze_creak | cotton bales creak beside matches | -9 | -15.0 | -28.4 | +0.00 |
| 16 | 44.716 | 1341.5 | hands_strain | smouldering bale strain whoosh | -10 | -16.0 | -29.4 | +0.00 |
| 17 | 46.343 | 1390.3 | empty_pop | thousand sparks: soft pop + thump | -5 | -11.0 | -24.4 | +0.00 |
| 18 | 46.343 | 1390.3 | empty_swell | smoulder swelling | -10 | -16.0 | -29.4 | +0.00 |
| 19 | 48.710 | 1461.3 | survived_clank | memorial quiet clanks | -11 | -17.0 | -30.4 | +0.00 |
| 20 | 57.923 | 1737.7 | crater_steps | footsteps by memorial | -16 | -22.0 | -35.4 | +0.00 |
| 21 | 58.723 | 1761.7 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.4 | +0.20 |
| 22 | 59.523 | 1785.7 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.4 | +0.00 |
| 23 | 63.976 | 1919.3 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.4 | +0.30 |
