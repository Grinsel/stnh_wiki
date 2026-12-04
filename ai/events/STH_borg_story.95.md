# This far, no further!

- **Type:** Event
- **ID:** `STH_borg_story.95`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.95](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.95)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** This far, no further! (text key `STH_borg_story.95.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgQueen` ([image](https://www.stnewhorizons.org/pictures/borgQueen.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

On the bridge of \[sth_first_contact_ship.GetName\] the crew debate their next actions, despite the efforts of the Starfleet crew the Borg's advances have been unstoppable and despite initial successes with modulated phasers, the Borg's relentless ability to adapt has allowed them to push ever closer to the Bridge. The suggestion to set the self-destruct is met with initial fury, but the realisation that they are out of options soon dawns on all. As the senior staff set the auto-destruct the commanding officer has the urge to confront the Borg and buy their crew time to escape.

## Description variant 2 of 2

On the bridge of \[sth_first_contact_ship.GetName\] the crew debate their next actions, sitting back and allowing the Borg to come to us has resulted in fewer casualties, but the loss of most of the ship. Any access to the Borg held decks would be impossible and despite the anger of losing their ship to the Borg the crew know their only option is to abandon ship and attempt to destroy \[sth_first_contact_ship.GetName\].

## Options (2)

1. Abandon the Ship.
2. Confront the Queen.

## Option 1 of 2: Abandon the Ship.

Button text key: `STH_borg_story.95.a`

### Effects

- Set country flag *"first_contact_blow_up"*
- Trigger event [STH_borg_story.102](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_first_contact_ship"* is set
  - Destroy Ship: This

### Triggers events

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)

### Flags set

`first_contact_blow_up`

## Option 2 of 2: Confront the Queen.

Button text key: `STH_borg_story.95.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"first_contact_deflector_success_bad"* is set
  - Country flag *"first_contact_commander"* is set

### Effects

- Set country flag *"first_contact_confront_queen"*
- Trigger event [STH_borg_story.96](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md)

### Triggers events

- [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`)

### Flags set

`first_contact_confront_queen`

## Triggered By (3)

Events that fire this event:

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`) - via option 1 "Return to Earth."
- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`) - via option 1 "History has been made."
- [The Phoenix has been destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md) (`STH_borg_story.94`) - via option 1 "This is a disaster."

## Triggers (2)

Events this event fires:

- [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`) - from option 2
- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`) <- **this event**

## Flags set by this event

`first_contact_blow_up`, `first_contact_confront_queen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
