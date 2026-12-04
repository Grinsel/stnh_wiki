# Trill Symbiosis Commission

- **Type:** Event
- **ID:** `STH_trill_mechanics.9`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.9](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Trill Symbiosis Commission (text key `STH_trill_mechanics.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `trillsym_room` ([image](https://www.stnewhorizons.org/pictures/trillsym_room.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Guardian \[TSCleader.GetName\] from the Trill Symbiosis Commission. The Great Caves of Mak'ala await your visit to consult with the Symbiots or to consider a joining between host and Symbiont.

Our Guardians await your visit.

**Condition** (this text is used if):

- Country flag *"trill_republic"* is set

## Description variant 2 of 2

Greetings offworlder, we welcome your visit to Trill. I am \[TSCleader.GetName\] a Guardian from the Caves of Mak'ala, we tend to the Trill Symbionts whilst they empart their knowledge and wisdom upon us.

What is it we can do for you today?

**Condition** (this text is used if):

- Is Overlord To: Event Target:Trill Republic

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"talkingToTSC"* is set
- Country flag *"trill_republic"* is set OR Is Overlord To: Event Target:Trill Republic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Symbionts Exist: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_symbiosis_commission"* is set
  - **Ruler:**
    - Remember this as target *"TSCleader"*
- Set country flag *"talkingToTSC"*

## Options (5)

1. What role does the Commission play?
2. Review all Symbionts available within the caves.
3. Attempt to recruit a Symbiont from the pools.
4. Begin the joining ritual.
5. Exit.

## Option 1 of 5: What role does the Commission play?

Button text key: `STH_trill_mechanics.10.a`

### Effects

- **Response text:** We manage the Trill pools within the Caves. From here you can look to recruit a new Symbiont from the pools or join together a host and symbiont.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Review all Symbionts available within the caves.

Button text key: `STH_trill_mechanics.10.b`

### Effects

- Trigger event [STH_trill_mechanics.11](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`)

## Option 3 of 5: Attempt to recruit a Symbiont from the pools.

Button text key: `STH_trill_mechanics.10.c`

### Effects

- Trigger event [STH_trill_mechanics.15](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Recruit a new Symbiont from the Pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md) (`STH_trill_mechanics.15`)

## Option 4 of 5: Begin the joining ritual.

Button text key: `STH_trill_mechanics.10.d`

### Effects

- Trigger event [STH_trill_mechanics.20](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`)

## Option 5 of 5: Exit.

Button text key: `STH_agency.50.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToTSC"*

## Triggered By (7)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 10 "Trill Symbiosis Commission Menu."
- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`) - via option 1 "Back."
- [Recruit a new Symbiont from the Pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md) (`STH_trill_mechanics.15`) - via option 2 "Back."
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.16.md) (`STH_trill_mechanics.16`) - via option 1 "Welcome new Symbiont."
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.17.md) (`STH_trill_mechanics.17`) - via option 1 "Welcome new Symbiont."
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.18.md) (`STH_trill_mechanics.18`) - via option 1 "Welcome new Symbiont."
- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`) - via option 6 "Back."

## Triggers (3)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`) - from option 2
- [Recruit a new Symbiont from the Pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md) (`STH_trill_mechanics.15`) - from option 3
- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) <- **this event**

## Flags set by this event

`talkingToTSC`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
