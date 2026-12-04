# Locked out system \[From.GetName\].

- **Type:** Event
- **ID:** `STH_qpedia.1111`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.1111](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.1111)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** Locked out system \[From.GetName\]. (text key `STH_qpedia.1111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

Well, well... the human desire to have what is not allowed. You may be aware that there are now certain systems that you may want to own, but are unable to build an outpost in them.

There are now two new types of systems which you cannot own. The 1st type are environmental systems, such as certain black holes, nebulas, or hazard systems, these are designed to split up the map for gameplay reasons.

The second type called event systems, are added for event purposes and may serve a story purpose at a later stage.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **The owner:**
  - Is player-controlled
- **FROM:**
  - Has active modifier **Sealed System**
- Ship class is **Science Ship** OR Ship class is **Construction Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (2)

1. But I really want it!
2. Close

## Option 1 of 2: But I really want it!

Button text key: `STH_qpedia.1111.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Arguing with the Q, well, well... that's a risky decision, whole fleets have been known to vanish in a.... snap.

## Option 2 of 2: Close

Button text key: `CLOSE`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system`

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
