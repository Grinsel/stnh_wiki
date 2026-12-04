# Inbound Message from the Klingon Ambassador

- **Type:** Event
- **ID:** `STH_redemption.5`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.5](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Inbound Message from the Klingon Ambassador (text key `STH_redemption.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Greetings I am K'Ehleyr, Federation Ambassador to the Klingon Empire, I've been approached by my counterpart from the Empire to ask for our attendance at an important meeting, it appears the Chancellor of the Empire is in dire health and has asked for one of our finest to act as the Arbiter of Succession in the upcoming ceremony. This act will go a long way in cementing our relationship with the Empire and ensuring that the best possible outcome is reached for future Federation-Klingon relations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kehleyr"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: K'Ehleyr
    - Gender: Female
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Ethic: Militarist
    - Custom Description: K'Ehleyr, the daughter of a Human mother and a Klingon father, was an ambassador and special emissary of the Federation in the 2360s.
    - **Traits:**
      - Trait: Diplomat
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kehleyr"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: CharKEhleyr
      - Change Background Job: Government Employee
      - Remember this globally as target *"kehleyr"*
  - Set country flag *"kehleyr_spawned"*
  - *Log: "kehleyr Spawned"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"kehleyr"* is set
    - Remember this globally as target *"kehleyr"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Conference Location
  - Remember this as target *"conference_location"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingon_leader"*

## Options (2)

1. What role does the Arbiter play?
2. Proceed.

## Option 1 of 2: What role does the Arbiter play?

Button text key: `STH_redemption.5.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Chancellor \[klingon_leader.GetName\] requires our help to oversee the Rite of Succession, a process which selects the next Chancellor of the Empire, a role which I am told he feels he can trust no one within the Empire.
- Trigger event [STH_redemption.6](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) after 3 days

### Triggers events

- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`)

## Option 2 of 2: Proceed.

Button text key: `STH_redemption.5.b`

### Effects

- Trigger event [STH_redemption.6](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) after 3 days

### Triggers events

- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`)

## Triggered By (1)

Events that fire this event:

- [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`) - via option 2 "Qapla'."

## Triggers (1)

Events this event fires:

- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`)
- depth 6: [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`)
- depth 7: [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`)
- depth 8: [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`) <- **this event**

## Flags set by this event

`kehleyr`, `kehleyr_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
