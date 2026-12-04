# Tutorial: Diplomacy

- **Type:** Event
- **ID:** `sth_q_events.7002`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7002](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Tutorial: Diplomacy (text key `tutorial.2006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Communications protocols have been established. We can now engage in Diplomacy with this Empire. Their current opinion of us depends on how First Contact was conducted.

To engage in Diplomacy;

the Contacts button on the left side bar or press F10

$tttt$$tt$

During first contact, we also gain Intel. As we gain further Intel on an empire, more details about them become visible to us.

## Trigger Conditions

The event can only fire if:

- Event chain *"tutorial_23_chain"* is active
- **Not:** Country flag *"firstcontact_tutorial_established_regular"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"firstcontact_tutorial_established_regular"*
- Set country flag *"firstcontact_tutorial_completed"*
- **Add Event Chain Counter:**
  - Event Chain: Tutorial 23 Chain
  - Counter: Contacts Made
  - `amount = 1`
- +15 Complete Tutorial Step
- `_researched_contact = true`

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- End event chain: *"tutorial_23_chain"*

## Triggered By (1)

Events that fire this event:

- [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md)
- depth 1: [Tutorial: Diplomacy](https://www.stnewhorizons.org/ai/events/sth_q_events.7002.md) (`sth_q_events.7002`) <- **this event**

## Flags set by this event

`firstcontact_tutorial_completed`, `firstcontact_tutorial_established_regular`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
