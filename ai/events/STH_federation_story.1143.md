# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1143`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1143](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1143)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1143.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

Your leader \[skorr_jihad_leader.GetName\] proved \[skorr_jihad_leader.GetHerHim\]self many times over in retrieving the Soul of Alar from the traitor TChar.

Having killed TChar in lawful defence, \[skorr_jihad_leader.GetName\] is entitled to the contents of his library... however we believe you may find a substitute in access to the Soul itself to be more valuable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"kingdom_of_skorr"* is set
  - Remember this as target *"kingdom_of_skorr"*
- Set country flag *"skorr_jihad_crisis_resolved_peacefully"*
- **If the following is true:**
  - **Target "skorr jihad leader":**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Create a new fleet:**
    - Name: Skorr Transport
  - **The newly created fleet:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name: Skorr Transport
      - Design: Skorr Naval Transport
      - Graphical Culture: Generic 01
    - **Set Location:**
      - **Target:** root.capital_scope
      - +400 Distance
      - Angle:
    - Set Leader: Skorr Jihad Leader
- **If the following is true:**
  - **Target "skorr jihad leader":**
    - Is Army Leader: **yes**
- **Then do:**
  - **Create a new fleet:**
    - Name: Skorr Transport
  - **The newly created fleet:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name: Skorr Transport
      - Design: Skorr Army Transport
      - Graphical Culture: Generic 01
    - **Set Location:**
      - **Target:** root.capital_scope
      - +400 Distance
      - Angle:
    - Set Leader: Skorr Jihad Leader

## Options (4)

1. What is the wisdom of Alar?
2. What is in TChar's library?
3. We wish to sample Alar's wisdom.
4. We wish to inherit TChar's library.

## Option 1 of 4: What is the wisdom of Alar?

Button text key: `STH_federation_story.1143.a`

### Effects

- **Response text:** Alar taught us to understand our place in the galaxy, and to better live among the younger races such as yourselves. Your politicians would be granted limited access to the telepathic aura of the Soul of Alar.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What is in TChar's library?

Button text key: `STH_federation_story.1143.b`

### Effects

- **Response text:** TChar's library is mostly technical, and contains details of some of our advanced weaponry. You are entitled to its contents, but consider the wisdom of Alar the greater prize.
- *Dialog only - no gameplay effects*

## Option 3 of 4: We wish to sample Alar's wisdom.

Button text key: `STH_federation_story.1143.c`

### Effects

- Add Research Option: The Word of Alar

## Option 4 of 4: We wish to inherit TChar's library.

Button text key: `STH_federation_story.1143.d`

### Effects

- Add Research Option: Dervish Device

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md) (`STH_federation_story.1141`) - via option 1 "Excellent!"

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1140.md) (`STH_federation_story.1140`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md) (`STH_federation_story.1141`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1143.md) (`STH_federation_story.1143`) <- **this event**

## Flags set by this event

`skorr_jihad_crisis_resolved_peacefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
