# An offering from one of our Member Worlds

- **Type:** Event
- **ID:** `STH_dominion_flavour.6002`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6002](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** An offering from one of our Member Worlds (text key `STH_dominion_flavour.6002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

As should be with the order of things, the solids of \[dominion_member_tribute_country1.GetName\] have presented us with an offering in praise of all they receive from the Dominion. They have paid tribute to the might and majesty of the Domion with an offering of energy credits to keep the machinery of state moving forward.

## Description variant 2 of 8

As should be with the order of things, the solids of \[dominion_member_tribute_country1.GetName\] have presented us with an offering in praise of all they receive from the Dominion. They have paid tribute to the might and majesty of the Domion with an offering of valuable resources to keep the machinery of state moving forward.

## Description variant 3 of 8

As should be with the order of things, the solids of \[dominion_member_tribute_country1.GetName\] have put their time and effort into delivering us a fleet of warships to supplement our fleets funded and delivered from their own shipyards.

The new fleet will be presented to us in the coming days.

## Description variant 4 of 8

As should be with the order of things, the solids of \[dominion_member_tribute_country1.GetName\] have turned over one of their systems, \[dominion_member_tribute_system1.GetName\] over to our Vorta to administer - along with all the wealth and military installations that come with it.

## Description variant 5 of 8

One of our member worlds, \[dominion_member_tribute_country1.GetName\] is refusing to pay us the respect and tribute that is owed to us for the protection and safety that comes from being within the Dominion family. As a direct consequence for this act of disrespect our Jem'Hadar troops have destroyed one of their vessels as a reminder of who their masters are.

## Description variant 6 of 8

One of our member worlds, \[dominion_member_tribute_country1.GetName\] is refusing to pay us the respect and tribute that is owed to us for the protection and safety that comes from being within the Dominion family. As a direct consequence for this act of disrespect our Jem'Hadar ships opened fire on one of their worlds as a reminder of their duty to the Dominion.

## Description variant 7 of 8

One of our member worlds, \[dominion_member_tribute_country1.GetName\] is refusing to pay us the respect and tribute that is owed to us for the protection and safety that comes from being within the Dominion family. As a direct consequence for this act of disrespect one of our changeling infiltrators has killed their ruler, we shall see if their replacement pays us the respect we are due.

## Description variant 8 of 8

One of our member worlds, \[dominion_member_tribute_country1.GetName\] is refusing to pay us the respect and tribute that is owed to us for the protection and safety that comes from being within the Dominion family. The Vorta representative to their homeworld has reminded them of their responsibility to the Dominion.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_member_tribute_country"* is set
  - Remember this as target *"dominion_member_tribute_country1"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"tribute_system"* is set
  - Remember this as target *"dominion_member_tribute_system1"*

## Options (2)

1. This is the order of things.
2. The price has been paid.

## Option 1 of 2: This is the order of things.

Button text key: `STH_dominion_flavour.6002.a`

### Shows if

The option is only shown if:

- Country flag *"dominion_member_tribute_energy"* is set OR Country flag *"dominion_member_tribute_resources"* is set OR Country flag *"dominion_member_tribute_ships"* is set OR Country flag *"dominion_member_tribute_system"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_member_tribute_country"* is set
  - Remember this as target *"dominion_member_tribute_country1"*
  - Trigger event [STH_dominion_flavour.6003](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) after 3 days

### Triggers events

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)

## Option 2 of 2: The price has been paid.

Button text key: `STH_dominion_flavour.6002.b`

### Shows if

The option is only shown if:

- Country flag *"dominion_member_tribute_punish_ship"* is set OR Country flag *"dominion_member_tribute_punish_planet"* is set OR Country flag *"dominion_member_tribute_punish_leader"* is set OR Country flag *"dominion_member_tribute_punish_nothing"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_member_tribute_country"* is set
  - Remember this as target *"dominion_member_tribute_country1"*
  - Trigger event [STH_dominion_flavour.6004](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) after 3 days

### Triggers events

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

## Triggered By (2)

Events that fire this event:

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`) - via option 2 "Present Energy to run their worlds.", option 3 "Gift a sum of materials from our stockpiles.", option 4 "Build them a fleet of warships.", option 5 "Offer \[tribute_system.GetName\].", option 6 "They shall have nothing from us."
- [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`) - from option 1
- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md)
- depth 1: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`)
- depth 2: [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`) <- **this event**
- depth 2: [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md)
- depth 2: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
