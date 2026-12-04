# Chroniton Frequency Detected

- **Type:** Event
- **ID:** `sth_krenim_flavour.61`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.61](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Chroniton Frequency Detected (text key `sth_krenim_flavour.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_krenim_2` ([image](https://www.stnewhorizons.org/pictures/krenim_2.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Following the \[FromFrom.GetName\]'s defeat at the hands of the Krenim's massive time shift, one of the surviving crew members has come to us with some positive news.

During the last attack they were able to scan an unexploded Chroniton weapon lodged in their ships hull. As a result we now have the frequency in which the Time Ship is out of phase. We now have an opportunity to study these findings and adapt our weapons and shields to match this frequency. It is likely the Krenim will soon alter this frequency, but for a time it could give us a slight advantage.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Special Project: Investigate Chroniton Frequency

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"time_ship_frequency_cooldown"* (600 days)

## Options (2)

1. Begin the investigation.
2. Continue without the investigation.

## Option 1 of 2: Begin the investigation.

Button text key: `sth_krenim_flavour.61.a`

### Requires

The option can only be picked if:

- Has Engineering Research: Amount: at least 500

### Effects

- Gain Engineering Research -500
- **Enable special project:**
  - Name: Investigate Chroniton Frequency
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Continue without the investigation.

Button text key: `sth_krenim_flavour.61.b`

## Triggered By (1)

Events that fire this event:

- [`sth_krenim_flavour.60`](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.60.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_krenim_flavour.60`](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.60.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_krenim_flavour.60`](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.60.md)
- depth 1: [Chroniton Frequency Detected](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.61.md) (`sth_krenim_flavour.61`) <- **this event**

## Flags set by this event

`time_ship_frequency_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
