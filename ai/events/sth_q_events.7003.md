# Tutorial: Diplomacy

- **Type:** Event
- **ID:** `sth_q_events.7003`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7003](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Tutorial: Diplomacy (text key `tutorial.2007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

We have made First Contact with a different type of civilization - one which is generally unwilling to engage in Diplomacy with others.

The diplomatic actions we can take with civilizations like this are limited, however they may decide to contact us from time to time.

## Trigger Conditions

The event can only fire if:

- Event chain *"tutorial_23_chain"* is active
- **Not:** Country flag *"firstcontact_tutorial_established_fe_marauder"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"firstcontact_tutorial_established_fe_marauder"*
- +15 Complete Tutorial Step
- `_researched_contact = true`

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Flags set by this event

`firstcontact_tutorial_established_fe_marauder`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
