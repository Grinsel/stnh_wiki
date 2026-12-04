# Weytahn Demilitarised

- **Type:** Event
- **ID:** `STH_andorian_flavour.33`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.33](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Weytahn Demilitarised (text key `STH_andorian_flavour.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_3` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn3.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

As agreed we have enforced the Demilitarisation of Weytahn, all military installations on the planet and system have been removed and Starfleet will enforce this agreement for the next 25 years.

The Andorians cooperated with the Starfleet officers and even though the Vulcan's didn't openly express any gratidude most believe they were thankful.

## Description variant 2 of 3

As agreed we have allowed the Demilitarisation of Weytahn and Starfleet has carried out the action as agreed. No military or army installations will be allowed to be built within the system for the next 25 years.

## Description variant 3 of 3

Starfleet has successfully fulfilled their duty and removed all weapons from the Andorian Imperial Guard facilities on Paan Mokar. This provides us with a certain degree of assurance that both United Earth and Andor can be trusted. However the High Command will continue to monitor the situation.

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

1. Logical.
2. Understood.
3. Understood.

## Option 1 of 3: Logical.

Button text key: `STH_andorian_flavour.33.a`

### Shows if

The option is only shown if:

- Is a Vulcan story empire

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "tct earth"
  - **Add Trust:**
    - `amount = 5`
    - Who: Event Target:Tct Earth

## Option 2 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Country flag *"andorian_empire"* is set

## Option 3 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is an Earth story empire

### Effects

- Apply opinion modifier *"opinion_small_boost"* towards Target "tct vulcan"
- Apply opinion modifier *"opinion_small_boost"* towards Target "tct andor"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - Remove modifier **"Andorian Siege of Weytahn"**
  - Apply modifier **"Demilitarised Planet"** for 9000 days

## Triggered By (1)

Events that fire this event:

- [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`) - via option 3 "Demilitarise Weytahn."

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
- depth 9: [Weytahn Demilitarised](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.33.md) (`STH_andorian_flavour.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
