# Weytahn not Demilitarised

- **Type:** Event
- **ID:** `STH_andorian_flavour.34`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.34](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Weytahn not Demilitarised (text key `STH_andorian_flavour.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_3` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn3.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our failure to fulfill our obligation to remove the military from Weytahn has raised a smile from the Andorian Empire, but despite the Vulcan's lack of outward emotions it is clear that our actions have seriously impacted our relationship with our oldest allies.

## Description variant 2 of 3

General Shran's faith in the Pink Skins has proven to be well placed, they have refused to get further involved in the situation on Weytahn allowing us to keep our military installations in place. It is only a shame we couldnt have been there to witness the Vulcan's faces when they were told.

## Description variant 3 of 3

Humanity has once again proven why we are correct in our assessment that they are not ready to join the galactic community. Their failure to act on the agreement has once against demonstrated their lack of maturity.

With both Andor and Earth set against further action against the colony, it would be illogical for us to take further actions at this point.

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

## Options (3)

1. Highly Illogical.
2. Excellent.
3. Understood.

## Option 1 of 3: Highly Illogical.

Button text key: `STH_andorian_flavour.34.a`

### Shows if

The option is only shown if:

- Is a Vulcan story empire

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_broke_guarantee"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = -5`
    - Who: Event Target:Tct Earth

## Option 2 of 3: Excellent.

Button text key: `STH_andorian_flavour.34.b`

### Shows if

The option is only shown if:

- Country flag *"andorian_empire"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 25`
    - Who: Event Target:Tct Earth

## Option 3 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is an Earth story empire

### Effects

- Apply opinion modifier *"opinion_small_boost"* towards Target "tct andor"

## Triggered By (1)

Events that fire this event:

- [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`) - via option 4 "Refuse to implement the agreement."

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 9.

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
- depth 9: [Weytahn not Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.34.md) (`STH_andorian_flavour.34`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
