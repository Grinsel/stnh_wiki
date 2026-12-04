# Vulcan to keep Weytahn

- **Type:** Event
- **ID:** `STH_andorian_flavour.30`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.30](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Vulcan to keep Weytahn (text key `STH_andorian_flavour.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_3` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn3.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Following tense negotiations in which neither side were prepared to back down, an agreement was finally reached between Vulcan and Andoria, largely thanks to the unrelenting tenacity of our negotiating team.

Our negotiating team believed the threat to Vulcan's borders was too great to allow the Andorians to keep the planet so close to the Vulcan homeworld.

Whilst the tension between Vulcan and Andor has been diminished, we have missed an opportunity to bolster our fledgling relationship with the Imperial Guard.

## Description variant 2 of 3

Following a protracted period of negotiations a compromise has been reached between ourselves and the Andorian government. In exchange for us relinquishing any claims on Andorian territory and the organised removal of any of our listening outposts, then the colony on Paan Mokar will remain in our control. Our skepticism over the trustworthiness of the Andorians has been somewhat alleviated by their actions here today and our initial reservations over the Humans involvement also appears to have been slightly unfounded.

## Description variant 3 of 3

Every negotiation must come with a compromise and this not something we Andorians should be afraid of, however Pink Skins remain under the heel of their Vulcan superiors and were not brave enough to support our claim on Weytahn. With both Vulcan and Earth in support of us abandoning our claim, we have little choice but to accept the new treaty.

Our team did mention that the Vulcan Ambassador acted with honour and dignity, perhaps not all Vulcan's are as bad as first thought.

## Trigger Conditions

The event can only fire if:

- Country flag *"vulcan_high_command"* is set OR Country flag *"united_earth"* is set OR Country flag *"andorian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this as target *"tct_earth"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Remember this as target *"tct_vulcan"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this as target *"tct_andor"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - Remove modifier **"Andorian Siege of Weytahn"**
  - Apply modifier **"Recently Liberated"** for 360 days

## Options (1)

1. Sign the treaty.

## Option 1 of 1: Sign the treaty.

Button text key: `STH_andorian_flavour.30.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Earth
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct vulcan"
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Vulcan
    - Modifier: The 2050 Territorial Compromise Treaty
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "tct andor"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct vulcan"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 10`
    - Who: Event Target:Tct Vulcan

## Triggered By (2)

Events that fire this event:

- [Negotiations](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`) - via option 2 "The risk to Vulcan is too high."
- [`STH_andorian_flavour.29`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.29.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`)
- depth 6: [`STH_andorian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md)
- depth 7: [`STH_andorian_flavour.27`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.27.md)
- depth 8: [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`)
- depth 9: [Negotiations](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`)
- depth 10: [Vulcan to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
