# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.13`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.13](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_4` ([image](https://www.stnewhorizons.org/pictures/spaceSeed4.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

'Captains log, supplemental. Control of the \[Root.GetFleetName\] has been regained. I wish my next decisions were no more difficult. Khan and his people. What a waste to put them in a reorientation centre. And what do I do about McGivers?'

A Court-Martial is convened and the senior staff are in full dress uniforms and seated around the table. Khan and Lieutenant McGivers are brought in.

'This hearing is now in session. Under the authority vested in me by Command, I declare all charges and specifications in this matter have been dropped.'

The Medical Officer asks a question but is interrupted by the Captain.

'Number One, our heading takes us near the Ceti Alpha star system?'

'Quite correct, Captain. Planet number five there is habitable, although a bit savage, somewhat inhospitable.'

'But no more the Australia's Botany Bay colony was at the beginning. Those men went on to tame a continent, Mister Khan. Can you tame a world?'

Khan replies, 'Have you ever read Milton, Captain?'

'Yes. I understand. Lieutenant Marla McGivers. Given a choice of court-martial or accompanying them there what do you choose?'

'I'll go with him, Sir.'

'This hearing is closed.'

Khan and Lieutenant McGivers are escorted out and the Science Officer turns to Captain \[Root.GetLeaderName\] and states, it would be interesting to return to that world in a hundred years and to learn what crop has sprung from the seed that was planted today.

## Options (1)

1. Indeed it would.

## Option 1 of 1: Indeed it would.

Button text key: `STH_space_seed_event.13.a`

### Effects

- **The leader:**
  - +1000 Add Experience
- **The owner:**
  - Set country flag *"khan_alive"*
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

### Flags set

`khan_alive`

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`) - via option 2 "The risk is too great, convene a Court-Martial."

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`)
- depth 8: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`)
- depth 9: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.13.md) (`STH_space_seed_event.13`) <- **this event**

## Flags set by this event

`khan_alive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
