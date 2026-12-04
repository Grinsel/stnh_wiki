# Every Man Has His Price

- **Type:** Event
- **ID:** `STH_traditions.52`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.52](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Every Man Has His Price (text key `STH_traditions.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengi_ship` ([image](https://www.stnewhorizons.org/pictures/ferengi_ship.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

Now down to business, a bribe is only as successful as the amount of Latinum willing to be gambled.

Should we gamble high or low in our attempt to obtain this intel.

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- Has Active Tradition: Every Man Has His Price OR Has adopted tradition **Every Man Has His Price**

## Options (4)

1. Prepare a small bribe.
2. Prepare a medium bribe.
3. Prepare a large bribe.
4. There is no profit in this venture.

## Option 1 of 4: Prepare a small bribe.

Button text key: `STH_traditions.52.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Latinum: Amount: more than 50

### Effects

- Gain Latinum -50
- Set country flag *"bribe_country_low"* (30 days)
- Trigger event [STH_traditions.53](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) after 2 days

### Triggers events

- [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)

### Flags set

`bribe_country_low`

## Option 2 of 4: Prepare a medium bribe.

Button text key: `STH_traditions.52.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Latinum: Amount: more than 100

### Effects

- Medium Fixed Latinum Cost: **yes**
- Set country flag *"bribe_country_med"* (30 days)
- Trigger event [STH_traditions.53](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) after 2 days

### Triggers events

- [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)

### Flags set

`bribe_country_med`

## Option 3 of 4: Prepare a large bribe.

Button text key: `STH_traditions.52.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Latinum: Amount: more than 150

### Effects

- Gain Latinum -150
- Set country flag *"bribe_country_high"* (30 days)
- Trigger event [STH_traditions.53](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) after 2 days

### Triggers events

- [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)

### Flags set

`bribe_country_high`

## Option 4 of 4: There is no profit in this venture.

Button text key: `STH_traditions.52.d`

## Triggered By (1)

Events that fire this event:

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`) - via option 1 "Send them to \[bribe_country_1.GetName\].", option 2 "Send them to \[bribe_country_2.GetName\].", option 3 "Send them to \[bribe_country_3.GetName\]."

## Triggers (1)

Events this event fires:

- [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`)
- depth 1: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)
- depth 2: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`) <- **this event**
- depth 3: [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)
- depth 4: [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`)
- depth 4: [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`)

## Flags set by this event

`bribe_country_high`, `bribe_country_low`, `bribe_country_med`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
