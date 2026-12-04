# Trill Symbiosis Commission

- **Type:** Event
- **ID:** `STH_trill_mechanics.11`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.11](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Trill Symbiosis Commission (text key `STH_trill_mechanics.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `trillsym_room` ([image](https://www.stnewhorizons.org/pictures/trillsym_room.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

The following Trill Symbionts are dwelling within the pools inside the caves.

\[not_joined_1.GetName\].

\[not_joined_2.GetName\].

\[not_joined_3.GetName\].

\[not_joined_4.GetName\].

\[not_joined_5.GetName\].

\[not_joined_6.GetName\].

\[not_joined_7.GetName\].

\[not_joined_8.GetName\].

\[not_joined_9.GetName\].

\[not_joined_10.GetName\].

We are also aware that the following Symbionts are currently joined:

\[joined_sym_1.GetName\].

\[joined_sym_2.GetName\].

\[joined_sym_3.GetName\].

\[joined_sym_4.GetName\].

\[joined_sym_5.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
  - **Ruler:**
    - Remember this as target *"TSCleader"*
- Set country flag *"talkingToTSC"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
  - Remember this as target *"not_joined_1"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
  - Remember this as target *"not_joined_2"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
  - Remember this as target *"not_joined_3"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
  - Remember this as target *"not_joined_4"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
  - Remember this as target *"not_joined_5"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
    - **Not all of these:**
      - Target "not joined 5" exists
      - Is the same as Target "not joined 5"
  - Remember this as target *"not_joined_6"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
    - **Not all of these:**
      - Target "not joined 5" exists
      - Is the same as Target "not joined 5"
    - **Not all of these:**
      - Target "not joined 6" exists
      - Is the same as Target "not joined 6"
  - Remember this as target *"not_joined_7"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
    - **Not all of these:**
      - Target "not joined 5" exists
      - Is the same as Target "not joined 5"
    - **Not all of these:**
      - Target "not joined 6" exists
      - Is the same as Target "not joined 6"
    - **Not all of these:**
      - Target "not joined 7" exists
      - Is the same as Target "not joined 7"
  - Remember this as target *"not_joined_8"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
    - **Not all of these:**
      - Target "not joined 5" exists
      - Is the same as Target "not joined 5"
    - **Not all of these:**
      - Target "not joined 6" exists
      - Is the same as Target "not joined 6"
    - **Not all of these:**
      - Target "not joined 7" exists
      - Is the same as Target "not joined 7"
    - **Not all of these:**
      - Target "not joined 8" exists
      - Is the same as Target "not joined 8"
  - Remember this as target *"not_joined_9"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "not joined 1" exists
      - Is the same as Target "not joined 1"
    - **Not all of these:**
      - Target "not joined 2" exists
      - Is the same as Target "not joined 2"
    - **Not all of these:**
      - Target "not joined 3" exists
      - Is the same as Target "not joined 3"
    - **Not all of these:**
      - Target "not joined 4" exists
      - Is the same as Target "not joined 4"
    - **Not all of these:**
      - Target "not joined 5" exists
      - Is the same as Target "not joined 5"
    - **Not all of these:**
      - Target "not joined 6" exists
      - Is the same as Target "not joined 6"
    - **Not all of these:**
      - Target "not joined 7" exists
      - Is the same as Target "not joined 7"
    - **Not all of these:**
      - Target "not joined 8" exists
      - Is the same as Target "not joined 8"
    - **Not all of these:**
      - Target "not joined 9" exists
      - Is the same as Target "not joined 9"
  - Remember this as target *"not_joined_10"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - Leader flag *"symbiont_host_joined"* is set
  - Remember this as target *"joined_sym_1"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "joined sym 1" exists
      - Is the same as Target "joined sym 1"
  - Remember this as target *"joined_sym_2"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "joined sym 1" exists
      - Is the same as Target "joined sym 1"
    - **Not all of these:**
      - Target "joined sym 2" exists
      - Is the same as Target "joined sym 2"
  - Remember this as target *"joined_sym_3"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Symbiotic**
    - Leader flag *"symbiont_host_joined"* is set
    - **Not all of these:**
      - Target "joined sym 1" exists
      - Is the same as Target "joined sym 1"
    - **Not all of these:**
      - Target "joined sym 2" exists
      - Is the same as Target "joined sym 2"
    - **Not all of these:**
      - Target "joined sym 3" exists
      - Is the same as Target "joined sym 3"
  - Remember this as target *"joined_sym_4"*

## Options (1)

1. Back.

## Option 1 of 1: Back.

Button text key: `STH_trill_mechanics.11.z`

### Effects

- Trigger event [STH_trill_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md)

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToTSC"*

## Triggered By (2)

Events that fire this event:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - via option 2 "Review all Symbionts available within the caves."
- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`) - via option 2 "Review all Symbionts available within the caves."

## Triggers (1)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`) <- **this event**

## Flags set by this event

`talkingToTSC`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
