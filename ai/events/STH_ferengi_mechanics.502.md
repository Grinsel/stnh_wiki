# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.502`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.502](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

'Rule of Acquisition number ten: greed is eternal.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the tenth rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved fruitful as the \[Root.GetRulerTitle\] was able to secure the support of several executives in key industries.

## Description variant 2 of 5

'Rule of Acquisition number sixteen: a deal is a deal.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the sixteenth rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved fruitful as the \[Root.GetRulerTitle\] was able to secure the support of several executives in key industries.

## Description variant 3 of 5

'Rule of Acquisition number seventeen: a contract is a contract is a contract... but only between Ferengi.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the seventeenth rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved fruitful as the \[Root.GetRulerTitle\] was able to secure the support of several executives in key industries.

## Description variant 4 of 5

'Rule of Acquisition number eighteen: a Ferengi without profit is no Ferengi at all.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the eighteenth rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved fruitful as the \[Root.GetRulerTitle\] was able to secure the support of several executives in key industries.

## Description variant 5 of 5

'Rule of Acquisition number twenty-one: never place friendship above profit.'

The conference is a resounding success, and a profitable one at that. Businessmen from across the \[Root.GetName\] have come to \[Root.Capital.GetName\] to hear \[Root.GetRulerTitle\] \[Root.GetRulerName\] give \[leader.GetHerHis\] thoughts on the twenty-first rule, and how it can apply to the modern \[Root.GetSpeciesName\].

The networking session after the speakers proved particularly fruitful as the \[Root.GetRulerTitle\] was able to secure the support of a number of executives in key industries.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"leader"*

## Options (1)

1. A great outcome.

## Option 1 of 1: A great outcome.

Button text key: `STH_ferengi_mechanics.502.a`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`) - via option 2 "Organise a standard conference."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.502.md) (`STH_ferengi_mechanics.502`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
