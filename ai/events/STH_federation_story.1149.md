# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1149`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1149](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1149)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1149.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

Your fleet captains have proved themselves many times over in defeating the forces of the traitor TChar.

Having killed TChar in lawful defence, you are entitled to the contents of his library... however we believe you may find a substitute in access to the Soul itself to be more valuable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"skorr_jihad_crisis_finished"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"kingdom_of_skorr"* is set
  - Remember this as target *"kingdom_of_skorr"*
- Set country flag *"skorr_jihad_crisis_resolved_forcefully"*
- Remove country flag *"skorr_jihad_crisis_war"*

## Options (4)

1. What is the wisdom of Alar?
2. What is in TChar's library?
3. We wish to sample Alar's wisdom.
4. We wish to inherit TChar's library.

## Option 1 of 4: What is the wisdom of Alar?

Button text key: `STH_federation_story.1149.a`

### Effects

- **Response text:** Alar taught us to understand our place in the galaxy, and to better live among the younger races such as yourselves. Your politicians would be granted limited access to the telepathic aura of the Soul of Alar.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What is in TChar's library?

Button text key: `STH_federation_story.1149.b`

### Effects

- **Response text:** TChar's library is mostly technical, and contains details of some of our advanced weaponry. You are entitled to its contents, but consider the wisdom of Alar the greater prize.
- *Dialog only - no gameplay effects*

## Option 3 of 4: We wish to sample Alar's wisdom.

Button text key: `STH_federation_story.1149.c`

### Effects

- Add Research Option: The Word of Alar

## Option 4 of 4: We wish to inherit TChar's library.

Button text key: `STH_federation_story.1149.d`

### Effects

- Add Research Option: Dervish Device

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.1148`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1148.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.1148`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1148.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1148`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1148.md)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1149.md) (`STH_federation_story.1149`) <- **this event**

## Flags set by this event

`skorr_jihad_crisis_finished`, `skorr_jihad_crisis_resolved_forcefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
