# Fleet caught dumping waste.

- **Type:** Event
- **ID:** `STH_malon_flavour.13`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Fleet caught dumping waste. (text key `STH_malon_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreighe2` ([image](https://www.stnewhorizons.org/pictures/malon2.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Reports are in from our waste exporting fleet \[dumping_run_ship.GetName\] and the results are mixed. The controller reports that the waste material was successfully dumped at the destination, but our presence was detected by the systems owner, \[dumping_loc_owner.GetName\], we are waiting to hear any official word from their officials, but our diplomatic teams are all set to deny any involvement and tell them to clean up their own mess.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"dumping_run_ship"* is set
  - Remember this as target *"dumping_run_ship"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_2"* is set OR Star flag *"dumping_location_3"* is set
  - **The owner:**
    - Remember this as target *"dumping_loc_owner"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Gain Latinum +100, Energy Credits +1000, Luxuries +50, Influence +50

## Triggered By (1)

Events that fire this event:

- [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md)
- depth 1: [Fleet caught dumping waste.](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) (`STH_malon_flavour.13`) <- **this event**
- depth 1: [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`)
- depth 2: [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
