# Incoming Transmission From Kai \[bajoranKai.GetName\]

- **Type:** Event
- **ID:** `STH_federation_flavour.2`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.2](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Incoming Transmission From Kai \[bajoranKai.GetName\] (text key `STH_federation_flavour.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings child, I am Kai \[bajoranKai.GetName\]. Thank you for allowing me to voice my concerns on this matter.

The family earrings my people wear are a key facet of the expression of their faith in the Prophets.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remember this as target *"bajoran_republic"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoranReligionCountry"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranKai"* is set
    - Remember this as target *"bajoranKai"*

## Options (3)

1. Amend the dress code.
2. Tell me more about the earrings.
3. The dress code is non-negotiable.

## Option 1 of 3: Amend the dress code.

Button text key: `STH_federation_flavour.2.a`

**Tooltip:** *\[bajoran_republic.GetName\]'s Federation accession process accelerated 10%.* (key `STH_federation_flavour.2.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 25

### Effects

- **Response text:** Walk in the Prophet's light, child.
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - +250 Add Situation Progress
- Tiny Fixed Influence Cost: **yes**

## Option 2 of 3: Tell me more about the earrings.

Button text key: `STH_federation_flavour.2.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The earrings are but the most visible symbols of our faith. Each is unique, bearing the symbol of the family of the wearer. Newly engaged couples will exchange earrings as a token of their love for each other and the Prophets. These may look like mere trinkets to you, \[Root.GetRulerTitle\], but they have been central to our identity for tens of thousands of years!

## Option 3 of 3: The dress code is non-negotiable.

Button text key: `STH_federation_flavour.2.c`

**Tooltip:** *\[bajoran_republic.GetName\]'s Federation accession process set back 10%.* (key `STH_federation_flavour.2.c.tooltip`)

### Effects

- **Response text:** The Prophets will not be pleased, hear me.
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -500 Add Situation Progress
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - Trigger event [STH_federation_flavour.3](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) after 4 days
- Tiny Fixed Unity Reward: **yes**

### Triggers events

- [Bajor Backs out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) (`STH_federation_flavour.3`)

## Triggered By (1)

Events that fire this event:

- [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`) - via option 1 "Schedule a meeting with the Kai."

## Triggers (1)

Events this event fires:

- [Bajor Backs out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) (`STH_federation_flavour.3`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`)
- depth 1: [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`) <- **this event**
- depth 2: [Bajor Backs out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) (`STH_federation_flavour.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
