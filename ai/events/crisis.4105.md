# Community Declares Us "Galactic Crisis"

- **Type:** Event
- **ID:** `crisis.4105`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4105](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Community Declares Us "Galactic Crisis" (text key `crisis.4105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_crisis_declared` ([image](https://www.stnewhorizons.org/pictures/crisis_declared.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Recognizing the threat we pose, the wretched members of the Galactic Community have passed a resolution condemning our actions and declaring us a "crisis of galactic proportions." In a rare moment of unity, the members of the Community have all joined forces and declared war on us.

Under the leadership of the Galactic Custodian, their fleets are assembling to launch an attack on our territory. The battle for the galaxy has begun.

**Condition** (this text is used if):

- Is homicidal OR Has ascension perk **The Weak will Perish**
- **For any playable country where:**
  - Is Galactic Custodian: **yes**

## Description variant 2 of 3

Recognizing the threat we pose, the wretched members of the Galactic Community have passed a resolution condemning our actions and declaring us a "crisis of galactic proportions." In a rare moment of unity, the members of the Community have all joined forces and declared war on us.

Their fleets are assembling to launch an attack on our territory. The battle for the galaxy has begun.

**Condition** (this text is used if):

- Is homicidal OR Has ascension perk **The Weak will Perish**
- **None of the following:**
  - **For any playable country where:**
    - Is Galactic Custodian: **yes**

## Description variant 3 of 3

The corrupt fools in the Galactic Community have passed a resolution declaring us a "crisis" and a "threat to all sapient life." In light of these absurds allegations, a state of total war now exists between the \[Root.GetName\] and the entirety of the Galactic Community.

This war will continue until either us or the Community have been utterly destroyed... or they repeal the resolution.

**Condition** (this text is used if):

- Is not homicidal
- **Not:** Has ascension perk **The Weak will Perish**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any playable country where:**
    - Is Galactic Custodian: **yes**
- **Then do:**
  - **Random Playable Country:**
    - **Where:**
      - Is Galactic Custodian: **yes**
    - Remember this as target *"custodian"*

## Options (2)

1. This will be glorious.
2. This is madness!

## Option 1 of 2: This will be glorious.

Button text key: `crisis.4105.a`

### Shows if

The option is only shown if:

- Is homicidal OR Has ascension perk **The Weak will Perish**

## Option 2 of 2: This is madness!

Button text key: `crisis.4105.b`

### Shows if

The option is only shown if:

- Is not homicidal
- **Not:** Has ascension perk **The Weak will Perish**

## Triggered By (1)

Events that fire this event:

- [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md)
- depth 1: [Galactic Crisis Declared](https://www.stnewhorizons.org/ai/events/crisis.4100.md) (`crisis.4100`)
- depth 1: [Community Declares Us "Galactic Crisis"](https://www.stnewhorizons.org/ai/events/crisis.4105.md) (`crisis.4105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
