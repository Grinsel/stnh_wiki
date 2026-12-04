# Incoming hail from Remus

- **Type:** Event
- **ID:** `STH_nemesis.52`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.52](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Incoming hail from Remus (text key `STH_nemesis.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Hello \[Root.GetRulerTitle\] let me get straight to the point, we Reman's are a proud people and it is hard for us to approach you with this request. We have fought and died to obtain our freedom and the right to live our lives free from the Romulan whip and the darkness that is Remus. All we ask is for what you take for granted, the opportunity to rule ourselves. Please add your voice to ours and maybe Romulus will finally listen.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"nemesis_reman_hail_received"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"reman_free_state"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"nemesis_reman_hail_received"*
- End event chain: *"sth_nemesis_chain"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RemanSpecies
    - Name: The Viceroy
    - Gender: Male
    - +4 Skill
- **The newly created leader:**
  - Set leader flag *"reman_viceroy"*
  - Remember this as target *"reman_viceroy"*

## Options (3)

1. What do you want?
2. We will support your independence.
3. You belong to the Romulans.

## Option 1 of 3: What do you want?

Button text key: `STH_nemesis.52.a`

### Effects

- **Response text:** We have identified a small planet within Romulan space, we wish to make this world our home and be free to govern ourselves.
- *Dialog only - no gameplay effects*

## Option 2 of 3: We will support your independence.

Button text key: `STH_nemesis.52.b`

### Effects

- **Randomly choose one of:**
  - **20:**
    - Trigger event [STH_nemesis.54](https://www.stnewhorizons.org/ai/events/STH_nemesis.54.md) after 4 days
  - **10:**
    - **Modifier:**
      - `add = 20`
      - Global flag *"donatra_survived"* is set
    - **Modifier:**
      - `add = 5`
      - Country flag *"nemesis_leader_survived"* is set
    - Trigger event [STH_nemesis.53](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- [Reman freedom rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.54.md) (`STH_nemesis.54`)

## Option 3 of 3: You belong to the Romulans.

Button text key: `STH_nemesis.52.c`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

## Triggered By (1)

Events that fire this event:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`) - via option 1 "Congratulations.", option 2 "Good News.", option 3 "OK.", option 4 "A tragic event."

## Triggers (2)

Events this event fires:

- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`) - from option 2
- [Reman freedom rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.54.md) (`STH_nemesis.54`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sth_nemesis_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_romulanCapital`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (4):** [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`), [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`), [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`), [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`)

## Flags set by this event

`nemesis_reman_hail_received`, `reman_viceroy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
