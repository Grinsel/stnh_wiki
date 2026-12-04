# Imperium Declares Us "Galactic Crisis"

- **Type:** Event
- **ID:** `crisis.4106`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4106](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Imperium Declares Us "Galactic Crisis" (text key `crisis.4106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_crisis_declared` ([image](https://www.stnewhorizons.org/pictures/crisis_declared.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Recognizing the threat we pose, the wretched members of the Galactic Imperium have passed a resolution condemning our actions and declaring us a "crisis of galactic proportions." In a rare moment of Imperial unity, the members of the Imperium have all joined forces and declared war on us.

Under the leadership of the \[gal_emperor.GetRulerTitle\], their fleets are assembling to launch an attack on our territory. The battle for the galaxy has begun.

**Condition** (this text is used if):

- Is homicidal OR Has ascension perk **The Weak will Perish**

## Description variant 2 of 2

The \[gal_emperor.GetRulerTitle\] and their corrupt lackeys in the Imperial Senate have passed a resolution declaring us a "crisis" and a "threat to all sapient life." In light of these absurds allegations, a state of total war now exists between the \[Root.GetName\] and the entirety of the Galactic Imperium.

This war will continue until either us or the Imperium have been utterly destroyed... or they repeal the resolution.

**Condition** (this text is used if):

- Is not homicidal
- **Not:** Has ascension perk **The Weak will Perish**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Playable Country:**
  - **Where:**
    - Is Galactic Emperor: **yes**
  - Remember this as target *"gal_emperor"*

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

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
