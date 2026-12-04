# Religious Leader Speaks Out

- **Type:** Event
- **ID:** `STH_occupation_situation.27`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.27](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Religious Leader Speaks Out (text key `STH_occupation_situation.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Children of the Prophets, I speak for the downtrodden and voiceless, for we are all loved by the Prophets... this partnership with the Cardassians is a shame, we live under occupation as our freedoms are eroded and our way of life is slowly taken from us.

I urge all of us to stand united and in a single voice ask the Cardassians to leave our world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:BajoranSpecies
  - Name: Yevir Linjarin
  - Gender: Male
  - +45 Set Age
  - +1 Skill
  - Randomize Traits: **yes**
  - Background Planet: Event Target:BajorPlanet
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"stnh_hero_leader"*
    - Set leader flag *"bajoranVedek"*
- **Pick a random owned leader:**
  - **Where:**
    - IsBajoranReligiousLeader: **yes**
  - Remember this as target *"BajoranReligiousLeader"*
  - **Set Timed Leader Flag:**
    - Flag: Occupation Situation Religious Leader
    - `days = 50`
  - +75 Add Experience

## Options (1)

1. A Free Bajor!

## Option 1 of 1: A Free Bajor!

Button text key: `STH_occupation_situation.27.a`

### Effects

- Sth Bajoran Occupation Add Progress Half: **yes**
- **The capital planet:**
  - Apply modifier **"Unrest (Spiritualist Attraction)"** for 360 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.28](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) after 14 days (random delay up to 2 days)

### Triggers events

- [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`)

## Triggered By (1)

Events that fire this event:

- [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`) <- **this event**

## Flags set by this event

`bajoranVedek`, `occupation_situation_religious_leader`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
