# Every Man Has His Price

- **Type:** Event
- **ID:** `STH_traditions.50`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.50](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Every Man Has His Price (text key `STH_traditions.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengi_ship` ([image](https://www.stnewhorizons.org/pictures/ferengi_ship.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

As rule of Acquisition 98 states, every man has his price... our agents have identified a number of key leaders from some foreign powers who might be worth testing how much latinum it would take for them to provide us with a few 'details' about their empire. This could be very profitable if one of our leaders could seal the deal.

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- Has Active Tradition: Every Man Has His Price OR Has adopted tradition **Every Man Has His Price**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Leader flag *"bribe_leader_2"* is set
      - Leader flag *"bribe_leader_3"* is set
  - Remember this as target *"bribe_leader_1"*
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader 1
    - `days = 30`
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - **None of these:**
      - Leader flag *"bribe_leader_1"* is set
      - Leader flag *"bribe_leader_3"* is set
  - Remember this as target *"bribe_leader_2"*
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader 2
    - `days = 30`
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
    - **None of these:**
      - Leader flag *"bribe_leader_1"* is set
      - Leader flag *"bribe_leader_2"* is set
  - Remember this as target *"bribe_leader_3"*
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader 3
    - `days = 30`

## Options (4)

1. Send \[bribe_leader_1.GetName\] to bargain.
2. Send \[bribe_leader_2.GetName\] to bargain.
3. Send \[bribe_leader_3.GetName\] to bargain.
4. There is no profit in this venture.

## Option 1 of 4: Send \[bribe_leader_1.GetName\] to bargain.

Button text key: `STH_traditions.50.a`

### Requires

The option can only be picked if:

- Target "bribe leader 1" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bribe_leader_1"* is set
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader Choosen
    - `days = 30`
- Trigger event [STH_traditions.51](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)

### Flags set

`bribe_leader_choosen`

## Option 2 of 4: Send \[bribe_leader_2.GetName\] to bargain.

Button text key: `STH_traditions.50.b`

### Requires

The option can only be picked if:

- Target "bribe leader 2" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bribe_leader_2"* is set
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader Choosen
    - `days = 30`
- Trigger event [STH_traditions.51](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)

### Flags set

`bribe_leader_choosen`

## Option 3 of 4: Send \[bribe_leader_3.GetName\] to bargain.

Button text key: `STH_traditions.50.c`

### Requires

The option can only be picked if:

- Target "bribe leader 3" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bribe_leader_3"* is set
  - **Set Timed Leader Flag:**
    - Flag: Bribe Leader Choosen
    - `days = 30`
- Trigger event [STH_traditions.51](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)

### Flags set

`bribe_leader_choosen`

## Option 4 of 4: There is no profit in this venture.

Button text key: `STH_traditions.50.d`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`) <- **this event**
- depth 1: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)
- depth 2: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)
- depth 3: [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)
- depth 4: [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`)
- depth 4: [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`)

## Flags set by this event

`bribe_leader_1`, `bribe_leader_2`, `bribe_leader_3`, `bribe_leader_choosen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
