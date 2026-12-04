# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.501`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.501](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

'Rule of Acquisition number twenty-two: a wise man can hear profit on the wind.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the twenty-second rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved moderately fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a handful of junior executives in major industries.

## Description variant 2 of 5

'Rule of Acquisition number twenty-three: nothing is more important than your health... except for your money.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the twenty-third rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved moderately fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a handful of junior executives in major industries.

## Description variant 3 of 5

'Rule of Acquisition number thirty-one: never make fun of a Ferengi's mother.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the thirty-first rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved moderately fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a handful of junior executives in major industries.

## Description variant 4 of 5

'Rule of Acquisition number thirty-three: it never hurts to suck up to the boss.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the thirty-third rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved moderately fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a handful of junior executives in major industries.

## Description variant 5 of 5

'Rule of Acquisition number thirty-four: war is good for business.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the thirty-fourth rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved moderately fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a handful of junior executives in major industries.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"leader"*

## Options (1)

1. A good outcome.

## Option 1 of 1: A good outcome.

Button text key: `STH_ferengi_mechanics.501.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`) - via option 1 "Organise a modest conference."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.501.md) (`STH_ferengi_mechanics.501`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
