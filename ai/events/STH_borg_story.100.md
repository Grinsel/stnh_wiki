# Resistance is Futile

- **Type:** Event
- **ID:** `STH_borg_story.100`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.100](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Resistance is Futile (text key `STH_borg_story.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle5` ([image](https://www.stnewhorizons.org/pictures/borgBattle5.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Diving for their phaser the Captain is able to get off a number of shots taking down a couple of unsuspecting Drones before they could adapt, using their knowledge of the ship the commanding officer is soon able to to position themselves close to the Warp Coolant conduit. The Queen is too quick though and swats aside the Captains attempt to release the deadly gas. The Captain falls back against the solid form of another Borg Drone. Pinned by unflinching cold hands the Captain struggles to free themself, to escape the tubes that are forced against their neck. Assimilation is painful, but nothing matches the despair of knowing that your failure could spell the end of your species chances...

## Description variant 2 of 2

Moving close to the Queen and offering their lives as a Drone the commanding officer is soon able to to position themselves close to the Warp Coolant conduit, the Borg Queen smiles coldly and without joy and in a swift motion grabs the captain. 'You will make an excellent drone'.

Pinned by unflinching cold hands the Captain struggles to free themself, to escape the tubes that are forced against their neck. Assimilation is painful, but nothing matches the despair of knowing that your failure could spell the end of your species chances...

## Options (1)

1. The Captain is assimilated.

## Option 1 of 1: The Captain is assimilated.

Button text key: `STH_borg_story.100.a`

### Effects

- Set country flag *"first_contact_ship_defeat_1"*
- Set country flag *"first_contact_leader_dead"*
- Set country flag *"first_contact_ship_assimilated"*
- Trigger event [STH_borg_story.102](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_first_contact_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**

### Triggers events

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)

### Flags set

`first_contact_leader_dead`, `first_contact_ship_assimilated`, `first_contact_ship_defeat_1`

## Triggered By (2)

Events that fire this event:

- [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`) - via option 2 "Attempt to trick the Queen."
- [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`) <- **this event**

## Flags set by this event

`first_contact_leader_dead`, `first_contact_ship_assimilated`, `first_contact_ship_defeat_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
