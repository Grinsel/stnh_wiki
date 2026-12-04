# Andoria to keep Weytahn

- **Type:** Event
- **ID:** `STH_andorian_flavour.28`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.28](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Andoria to keep Weytahn (text key `STH_andorian_flavour.28.name`)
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

On the agreement that the Andorians limit the size of the colony and are restricted from converting the system into a military base, the planet of Paan Mokar will be handed over to the Andorians and hense forth be known as Weytahn once again. United Earth will carry the responsibility of ensuring that the Andorians remain within the confines of the agreement.

The establishment of a new Territorial Compromise Agreement will help to strengthen the fragile bond between the three powers.

Vulcan will require us to enforce the demilitarization of the planet, failure to do so will seriously harm our relationship with them, however it will earn us extra favour with the Andorians if we do not.

## Description variant 2 of 3

Following a prolonged period of negotiations a compromise has been reached between ourselves and the Andorian government. In exchange for multiple assorances and the agreement that United Earth will ensure that the Andorians remain true to the treaty we have agreed to allow the Andorians to keep the colony on Paan Mokar and the surrounding system. The establishment of a formal treaty should put an end to the ongoing threat to our borders and despite the loss of the colony, the decision was logical. The humans must now uphold the agreements they have made as part of the treaty.

## Description variant 3 of 3

Following a spirited period of negotiations a great victory for the peoples of Andorian was won. The pink skins played their part magnificantly and in the end it was agreed Weytahn would be formally handed over to the Andorian Empire alongside formal structuring of the borders between us. Many within the Imperial Guard did not believe the Vulcan's could be worked with, so this is a positive step forward and worth a glass of Andorian Whiskey.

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
  - Transfer ownership to: Target "tct andor"
  - Rename to **"Weytahn"**
  - Remove modifier **"Andorian Siege of Weytahn"**
  - **The star system:**
    - **Starbase:**
      - Transfer ownership to: Target "tct andor"

## Options (4)

1. Sign the treaty.
2. Sign the treaty.
3. Demilitarise Weytahn.
4. Refuse to implement the agreement.

## Option 1 of 4: Sign the treaty.

Button text key: `STH_andorian_flavour.28.a`

### Shows if

The option is only shown if:

- Country flag *"vulcan_high_command"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Vulcan
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan

## Option 2 of 4: Sign the treaty.

Button text key: `STH_andorian_flavour.28.a`

### Shows if

The option is only shown if:

- Country flag *"andorian_empire"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Vulcan
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan

## Option 3 of 4: Demilitarise Weytahn.

Button text key: `STH_andorian_flavour.28.b`

**Tooltip:** *Weytahn will gain the modifer Demilitarised Planet, preventing military installations to be built on the planet or system.* (key `STH_andorian_flavour.28.b.tooltip`)

### Shows if

The option is only shown if:

- Is an Earth story empire

### Effects

- **The owner:**
  - Tiny Fixed Influence Cost: **yes**
- Trigger event [STH_andorian_flavour.33](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"vulcan_high_command"* is set
    - Trigger event [STH_andorian_flavour.33](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) after 3 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Trigger event [STH_andorian_flavour.33](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Vulcan
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan

### Triggers events

- [Weytahn Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) (`STH_andorian_flavour.33`)

## Option 4 of 4: Refuse to implement the agreement.

Button text key: `STH_andorian_flavour.28.c`

### Shows if

The option is only shown if:

- Is an Earth story empire

### Effects

- Trigger event [STH_andorian_flavour.34](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"vulcan_high_command"* is set
    - Trigger event [STH_andorian_flavour.34](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) after 3 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Trigger event [STH_andorian_flavour.34](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Vulcan
    - Modifier: The 2050 Territorial Compromise Treaty
  - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Earth
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct vulcan"
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct andor"
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Andor
  - **Add Trust:**
    - `amount = 35`
    - Who: Event Target:Tct Vulcan

### Triggers events

- [Weytahn not Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) (`STH_andorian_flavour.34`)

## Triggered By (2)

Events that fire this event:

- [Negotiations](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`) - via option 1 "Andoria has the original claim."
- [`STH_andorian_flavour.27`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.27.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Weytahn Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) (`STH_andorian_flavour.33`) - from option 3
- [Weytahn not Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) (`STH_andorian_flavour.34`) - from option 4

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`)
- depth 6: [`STH_andorian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md)
- depth 7: [`STH_andorian_flavour.27`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.27.md)
- depth 8: [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
