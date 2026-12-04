# Borg on \[sth_first_contact_ship.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.79`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.79](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.79)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg on \[sth_first_contact_ship.GetName\] (text key `STH_borg_story.79.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle2` ([image](https://www.stnewhorizons.org/pictures/borgBattle2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

We have lost contact with the engineering deck, communications, internal sensors, everything. The security chief was about to send a security team to investigate, it appears they knew their ship was doomed, and with shields down they transported over without being detected. They'll assimilate the \[sth_first_contact_ship.GetName\], and then ...Earth. The crew are quickly able to lockdown the main computer before main power goes offline. Should the team confront the Borg or lockdown engineering and attempt to hold the Borg back.

## Options (2)

1. Send a team to confront the Borg.
2. Hold position.

## Option 1 of 2: Send a team to confront the Borg.

Button text key: `STH_borg_story.79.a`

### Effects

- Set country flag *"first_contact_confront"*
- Trigger event [STH_borg_story.80](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) after 1 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Set country flag *"first_contact_borg_delayed"*
    - **20:**
      - Set country flag *"first_contact_borg_adv"*

### Triggers events

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)

### Flags set

`first_contact_borg_adv`, `first_contact_borg_delayed`, `first_contact_confront`

## Option 2 of 2: Hold position.

Button text key: `STH_borg_story.79.b`

### Effects

- Set country flag *"first_contact_avoid"*
- Set country flag *"first_contact_borg_adv"*
- Trigger event [STH_borg_story.81](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) after 2 days

### Triggers events

- [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`)

### Flags set

`first_contact_avoid`, `first_contact_borg_adv`

## Triggered By (1)

Events that fire this event:

- [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`) - via option 1 "The Commander should remain.", option 2 "The Captain should remain."

## Triggers (2)

Events this event fires:

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`) - from option 1
- [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)
- depth 13: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`) <- **this event**

## Flags set by this event

`first_contact_avoid`, `first_contact_borg_adv`, `first_contact_borg_delayed`, `first_contact_confront`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
