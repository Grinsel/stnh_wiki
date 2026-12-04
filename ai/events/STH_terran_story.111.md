# The New Enterprise

- **Type:** Event
- **ID:** `STH_terran_story.111`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.111](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The New Enterprise (text key `STH_terran_story.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_combatproven` ([image](https://www.stnewhorizons.org/pictures/terran_nx_combatproven.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

As the Enterprise has brutally crushed the enemy fleet in the recent space battle for the \[system.GetName\] system, \[Root.Ruler.GetTitle\] \[Root.Ruler.GetName\] offers \[Root.Ruler.GetHerHis\] personal congratulations to lead engineers of the NX Project. The prototype's performance is exceptional and the data collected during this attack will allow even further improvements to her effectiveness.

Redesigned and optimized tactical stations, secondary navigational deflector dishes, specially trained elite crew - these are the advantages that NX-02 and -03 will be able to enjoy once they are completed.

The \[Root.Ruler.GetTitle\] believes that now is the time to proceed with construction of the remaining battlecruisers and then use the resulting fleet to finish off the rebels once and for all.

## Trigger Conditions

The event can only fire if:

- **FromFrom:**
  - Fleet flag *"terran_nx_fleet"* is set
- Country flag *"terran_empire"* is set
- Country flag *"terran_NX_needs_testing"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **The star system:**
    - Remember this as target *"system"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_terran_story.111.a`

### Effects

- **Enable special project:**
  - Name: The Honour Guard
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
