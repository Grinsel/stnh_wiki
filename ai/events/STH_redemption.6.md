# Rite of Succession

- **Type:** Event
- **ID:** `STH_redemption.6`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.6](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Rite of Succession (text key `STH_redemption.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Having worked with the Klingons and gained their respect, I am willing to speak with the Empire regarding the Rite of Succession. It would be remiss of me if I did not flag my concern about involving ourselves in the internal affairs of the Klingon Empire and we will have to inform them that whilst we can observe the event our role must remain neutral.

Remaining on good terms with the Empire will be a key outcome of this meeting and ensuring stability along our borders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - Is not the ruler
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"jeanlucPicard"* is set
    - **Modifier:**
      - `factor = 50`
      - Leader flag *"willriker"* is set
    - **Modifier:**
      - `factor = 5`
      - Leader flag *"worfLeader"* is set
  - Remember this as target *"redemption_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Conference Location
  - Remember this as target *"conference_location"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingon_leader"*

## Options (2)

1. You are cleared to proceed \[redemption_leader.GetName\].
2. This is not our business.

## Option 1 of 2: You are cleared to proceed \[redemption_leader.GetName\].

Button text key: `STH_redemption.6.a`

### Effects

- **Enable special project:**
  - Name: Political Conference
  - Location: Event Target:Conference Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Political Conference
    - Location: Event Target:Conference Location
- ***Behind the scenes:***
  - **Target "klingon empire":**
    - Trigger event [STH_redemption.10](https://www.stnewhorizons.org/ai/events/STH_redemption.10.md) after 2 days
  - **Target "romulan star empire":**
    - Trigger event [STH_redemption.7](https://www.stnewhorizons.org/ai/events/STH_redemption.7.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **+10000 priority**

### Triggers events

- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.7.md) (`STH_redemption.7`)
- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.10.md) (`STH_redemption.10`)

## Option 2 of 2: This is not our business.

Button text key: `STH_redemption.6.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_redemption.9](https://www.stnewhorizons.org/ai/events/STH_redemption.9.md) after 2 days
  - Apply opinion modifier *"opinion_abandoned"* towards Target "united federation of planets"
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_redemption.8](https://www.stnewhorizons.org/ai/events/STH_redemption.8.md) after 2 days

### Triggers events

- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.8.md) (`STH_redemption.8`)
- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.9.md) (`STH_redemption.9`)

## Triggered By (1)

Events that fire this event:

- [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`) - via option 1 "What role does the Arbiter play?", option 2 "Proceed."

## Triggers (4)

Events this event fires:

- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.7.md) (`STH_redemption.7`) - from option 1
- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.8.md) (`STH_redemption.8`) - from option 2
- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.9.md) (`STH_redemption.9`) - from option 2
- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.10.md) (`STH_redemption.10`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`)
- depth 6: [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`)
- depth 7: [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`)
- depth 8: [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`)
- depth 9: [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
