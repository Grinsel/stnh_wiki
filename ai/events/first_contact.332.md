# The Treachery of the \[From.Owner.GetName\]

- **Type:** Event
- **ID:** `first_contact.332`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.332](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.332)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** The Treachery of the \[From.Owner.GetName\] (text key `first_contact.332.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `first_contact_events.txt`

## Description (7 variants)

The event text has 7 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 7

While some were worried at the incursion of unknown alien vessels into our space, it was not clear until now just how much of a threat the \[From.Owner.GetName\] posed. It seems they landed a covert team on a remote part of \[abduction_planet.GetName\] to attempt to seize hostages for interrogation; however, thanks to our early warning systems, we were able to deploy our own special forces to cut off their escape. They will surely think twice before pulling a stunt like this again!

It seems our assailants - a group of \[From.Owner.GetSpeciesClass\] aliens - were under orders to take their own lives rather than allow themselves to be captured, but this incident has certainly given our \[This.Owner.GetResearchers\] abundant material to investigate.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 7

While some were worried at the incursion of unknown alien vessels into our space, it was not clear until now just how much of a threat the \[From.Owner.GetName\] posed. It seems they landed a covert team on a remote part of \[abduction_planet.GetName\] to attempt to seize hostages for interrogation; however, thanks to our early warning systems, we were able to deploy our own special forces to cut off their escape. They will surely think twice before pulling a stunt like this again!

It seems our assailants - a group of mechanical drones, perhaps guided by a rogue AI - were under orders to destroy themselves rather than allow themselves to be captured, but this incident has certainly given our \[This.Owner.GetResearchers\] abundant material to investigate.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness
- **The source -> The owner:**
  - Is a Machine Empire

## Description variant 3 of 7

While some were worried at the incursion of unknown alien vessels into our space, it was not clear until now just how much of a threat the \[From.Owner.GetName\] posed. It seems they sent a covert force to intercept one of our cargo vessels in the \[abduction_system.GetName\] system; however, in a stroke of fortune, we had several warships concealed nearby that were able to arrive on the scene quickly.

The enemy vessel was destroyed as it sought to escape, but its remains may yet yield some useful information.

**Condition** (this text is used if):

- **Not:** Target "abduction planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 4 of 7

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] landed a covert team on a remote part of \[abduction_planet.GetName\]; however, thanks to our precognitive threat detection systems, we were able to deploy our own special forces drones to cut off their escape. They will surely think twice before pulling a stunt like this again!

It seems the enemy - a group of \[From.Owner.GetSpeciesClass\] aliens - were given the command to take their own lives rather than allow themselves to be captured, but this incident has certainly given our \[This.Owner.GetResearchers\] abundant material to investigate.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is a Gestalt Consciousness

## Description variant 5 of 7

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] landed a covert team on a remote part of \[abduction_planet.GetName\]; however, thanks to our precognitive threat detection systems, we were able to deploy our own special forces drones to cut off their escape. They will surely think twice before pulling a stunt like this again!

It seems the enemy - a group of mechanical drones, perhaps guided by a rogue AI - were commanded to destroy themselves rather than allow themselves to be captured, but this incident has certainly given our \[This.Owner.GetResearchers\] abundant material to investigate.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is a Hive Mind
- **The source -> The owner:**
  - Is a Machine Empire

## Description variant 6 of 7

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] landed a covert team on a remote part of \[abduction_planet.GetName\]; however, thanks to our precognitive threat detection systems, we were able to deploy our own special forces drones to cut off their escape. They will surely think twice before pulling a stunt like this again!

It seems our assailants - a group of mechanical drones, perhaps guided by an AI like our own \[This.Owner.GetGovernmentName\] - were under orders to destroy themselves rather than allow themselves to be captured, but this incident has certainly given our \[This.Owner.GetResearchers\] abundant material to investigate.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is a Machine Empire
- **The source -> The owner:**
  - Is a Machine Empire

## Description variant 7 of 7

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] sent a covert force to intercept one of our logistics vessels in the \[abduction_system.GetName\] system; however, in a stroke of fortune, we had several warships concealed nearby that were able to arrive on the scene quickly.

The enemy vessel was destroyed as it sought to escape, but its remains may yet yield some useful information.

**Condition** (this text is used if):

- **Not:** Target "abduction planet" exists
- **The owner:**
  - Is a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Become hostile towards The source -> The owner

## Options (1)

1. We shall study their remains for clues.

## Option 1 of 1: We shall study their remains for clues.

Button text key: `first_contact.332.A`

### Effects

- **Random Active First Contact:**
  - **Where:**
    - **Contact Country:**
      - Is the same as The source -> The owner
  - **If the following is true:**
    - Target "abduction planet" exists
  - **Then do:**
    - +4 Add Stage Clues
  - **Otherwise:**
    - +2 Add Stage Clues

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
