# Her reign is over

- **Type:** Event
- **ID:** `STH_borg_story.98`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.98](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.98)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Her reign is over (text key `STH_borg_story.98.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle5` ([image](https://www.stnewhorizons.org/pictures/borgBattle5.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Diving for their phaser the Captain is able to get off a number of shots taking down a couple of unsuspecting Drones before they could adapt, using their knowledge of the ship the commanding officer is soon able to to position themselves close to the Warp Coolant conduit. A well aimed shot punctures the conduit spilling forth the deadly gas capable of destroying any organic flesh it touches. The Borg Queen summons her tentacles in a bit to escape, but the Captain is too quick and beats her to the second level of the Engineering Deck. A fierce fight erupts, but the Captain is fighting for more than just their own life and with a brutal kick sends the Borg Queen into the swirling cloud of deadly gas.

With the Borg Queen dead the remaining drones collapse, as if an invisible string holding them up had been cut. Once the coolant had been cleared all that remained was the skull of the Borg Queen writhing on the floor, attempting to regain control of all she had lost and with a swift snap of her spine her reign was over.

## Description variant 2 of 2

Moving close to the Queen and offering their lives as a Drone the commanding officer is soon able to to position themselves close to the Warp Coolant conduit. With a cry of Resistance is Futile and a well aimed shot punctures the conduit spilling forth the deadly gas capable of destroying any organic flesh it touches. The Borg Queen summons her tentacles in a bit to escape, but the Captain is too quick and beats her to the second level of the Engineering Deck. A fierce fight erupts, but the Captain is fighting for more than just their own life and with a brutal kick sends the Borg Queen into the swirling cloud of deadly gas.

With the Borg Queen dead the remaining drones collapse, as if an invisible string holding them up had been cut. Once the coolant had been cleared all that remained was the skull of the Borg Queen writhing on the floor, attempting to regain control of all she had lost and with a swift snap of her spine her reign was over.

## Options (1)

1. The Borg have been defeated.

## Option 1 of 1: The Borg have been defeated.

Button text key: `STH_borg_story.98.a`

### Effects

- Set country flag *"first_contact_ship_victory_1"*
- Set country flag *"first_contact_queen_dead"*
- Set country flag *"first_contact_leader_lives"*
- Set country flag *"first_contact_ship_lives"*
- Trigger event [STH_borg_story.102](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) after 1 days
- Add Relic: Skull of Borg Queen
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **yes**
    - Heir: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_first_contact_leader"* is set
  - +1500 Add Experience

### Triggers events

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)

### Flags set

`first_contact_leader_lives`, `first_contact_queen_dead`, `first_contact_ship_lives`, `first_contact_ship_victory_1`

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
- depth 5: [Her reign is over](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) (`STH_borg_story.98`) <- **this event**

## Flags set by this event

`first_contact_leader_lives`, `first_contact_queen_dead`, `first_contact_ship_lives`, `first_contact_ship_victory_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
