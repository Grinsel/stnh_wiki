# Lost and Found

- **Type:** Event
- **ID:** `STH_prodigy.21`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.21](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Lost and Found (text key `STH_prodigy.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Dal R'El, you stand before your Diviner and his progeny, my Gwyndala - my daughter. We are aware of your find within our mines and I demand that you take my Gwyn to its location. Failure to do as I command will see not only a punishment for yourself, but for your fellow prisoners.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Dal R'El
  - +2 Skill
  - +16 Set Age
  - Event Leader: **yes**
  - **Traits:**
    - Trait: Genetically Augmented
  - **Effect:**
    - Change Leader Portrait: CharDal 1
- **The newly created leader:**
  - Remember this as target *"dal_leader"*

## Options (5)

1. If I do this can I go free?
2. What is it you seek?
3. Why are you asking me to take Gwyn?
4. Go with Gwyn, escape will come later.
5. Insist on going alone, it will be easier to escape.

## Option 1 of 5: If I do this can I go free?

Button text key: `STH_prodigy.21.a`

### Effects

- **Response text:** Once I have my prize, your miserable lives are worthless.
- *Dialog only - no gameplay effects*

## Option 2 of 5: What is it you seek?

Button text key: `STH_prodigy.21.b`

### Effects

- **Response text:** The salvation of my people, the revenge for a generation lost... my Protostar!
- *Dialog only - no gameplay effects*

## Option 3 of 5: Why are you asking me to take Gwyn?

Button text key: `STH_prodigy.21.c`

### Effects

- **Response text:** Isn't it obvious? If you try to escape, she will kill you.
- *Dialog only - no gameplay effects*

## Option 4 of 5: Go with Gwyn, escape will come later.

Button text key: `STH_prodigy.21.d`

### Effects

- Set country flag *"prodigy_lostfound_gwyn"*
- Trigger event [STH_prodigy.22](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) after 2 days

### Triggers events

- [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`)

### Flags set

`prodigy_lostfound_gwyn`

## Option 5 of 5: Insist on going alone, it will be easier to escape.

Button text key: `STH_prodigy.21.e`

### Effects

- Set country flag *"prodigy_lostfound_no_gwyn"*
- Trigger event [STH_prodigy.22](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) after 2 days

### Triggers events

- [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`)

### Flags set

`prodigy_lostfound_no_gwyn`

## Triggered By (1)

Events that fire this event:

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`) - via option 1 "What could this mean?"

## Triggers (1)

Events this event fires:

- [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`) - from option 4, option 5

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)
- depth 7: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`) <- **this event**

## Flags set by this event

`prodigy_lostfound_gwyn`, `prodigy_lostfound_no_gwyn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
