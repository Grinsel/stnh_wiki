# Tribute Demanded

- **Type:** Event
- **ID:** `STH_federation_story.1023`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1023](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Tribute Demanded (text key `STH_federation_story.1023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Klingon Empire is demanding that we pay tribute as a form of recompense for the attack apon their ship. They are refusing to continue the peace talks unless we pay them these fund to repair the damage and apology for this insult.

Whilst the crew claim they took no actions against the Chancellor's ship, many think that we should accept the punishment and continue the peace talks.

## Options (2)

1. Pay and apologise.
2. Pay and apologise.

## Option 1 of 2: Pay and apologise.

Button text key: `STH_federation_story.1023.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 5000
- Has Latinum: Amount: at least 50
- Has Unity: Amount: at least 260

### Effects

- Gain Energy Credits -5000, Latinum -50, Unity -260
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1023](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md)

### Triggers events

- [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`)

## Option 2 of 2: Pay and apologise.

Button text key: `STH_federation_story.1023.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1020](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md)

### Triggers events

- [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`)

## Triggered By (2)

Events that fire this event:

- [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`) - via option 1 "Demand Tribute."
- [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`) - via option 1 "Pay and apologise."

## Triggers (2)

Events this event fires:

- [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`) - from option 2
- [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`)
- depth 10: [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`)
- depth 11: [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
