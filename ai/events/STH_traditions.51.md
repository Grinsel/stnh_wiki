# Every Man Has His Price

- **Type:** Event
- **ID:** `STH_traditions.51`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.51](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Every Man Has His Price (text key `STH_traditions.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengi_ship` ([image](https://www.stnewhorizons.org/pictures/ferengi_ship.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

Now that we have selected who will lead the bribery bid, we must decide which of our relations we should target. Any information we can gleam from these foreign powers could be very profitable and will please our Nagus greatly.

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- Has Active Tradition: Every Man Has His Price OR Has adopted tradition **Every Man Has His Price**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Has Established Contact: Event Target:Ferengi Alliance
    - **None of these:**
      - Country flag *"bribe_country_2"* is set
      - Country flag *"bribe_country_3"* is set
  - Remember this as target *"bribe_country_1"*
  - Set country flag *"bribe_country_1"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Has Established Contact: Event Target:Ferengi Alliance
    - **None of these:**
      - Country flag *"bribe_country_1"* is set
      - Country flag *"bribe_country_3"* is set
  - Remember this as target *"bribe_country_2"*
  - Set country flag *"bribe_country_2"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Has Established Contact: Event Target:Ferengi Alliance
    - **None of these:**
      - Country flag *"bribe_country_1"* is set
      - Country flag *"bribe_country_2"* is set
  - Remember this as target *"bribe_country_3"*
  - Set country flag *"bribe_country_3"* (30 days)

## Options (4)

1. Send them to \[bribe_country_1.GetName\].
2. Send them to \[bribe_country_2.GetName\].
3. Send them to \[bribe_country_3.GetName\].
4. There is no profit in this venture.

## Option 1 of 4: Send them to \[bribe_country_1.GetName\].

Button text key: `STH_traditions.51.a`

### Requires

The option can only be picked if:

- Target "bribe country 1" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bribe_country_1"* is set
  - Set country flag *"bribe_country_choosen"* (30 days)
- Trigger event [STH_traditions.52](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)

### Flags set

`bribe_country_choosen`

## Option 2 of 4: Send them to \[bribe_country_2.GetName\].

Button text key: `STH_traditions.51.b`

### Requires

The option can only be picked if:

- Target "bribe country 2" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bribe_country_2"* is set
  - Set country flag *"bribe_country_choosen"* (30 days)
- Trigger event [STH_traditions.52](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)

### Flags set

`bribe_country_choosen`

## Option 3 of 4: Send them to \[bribe_country_3.GetName\].

Button text key: `STH_traditions.51.c`

### Requires

The option can only be picked if:

- Target "bribe country 3" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bribe_country_3"* is set
  - Set country flag *"bribe_country_choosen"* (30 days)
- Trigger event [STH_traditions.52](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) after 2 days

### Triggers events

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)

### Flags set

`bribe_country_choosen`

## Option 4 of 4: There is no profit in this venture.

Button text key: `STH_traditions.51.d`

## Triggered By (1)

Events that fire this event:

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`) - via option 1 "Send \[bribe_leader_1.GetName\] to bargain.", option 2 "Send \[bribe_leader_2.GetName\] to bargain.", option 3 "Send \[bribe_leader_3.GetName\] to bargain."

## Triggers (1)

Events this event fires:

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`)
- depth 1: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`) <- **this event**
- depth 2: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)
- depth 3: [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)
- depth 4: [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`)
- depth 4: [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`)

## Flags set by this event

`bribe_country_1`, `bribe_country_2`, `bribe_country_3`, `bribe_country_choosen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
