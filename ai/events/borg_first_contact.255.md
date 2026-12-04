# The Borg Threat

- **Type:** Event
- **ID:** `borg_first_contact.255`
- **Listed in:** [Events > borg_first_contact](https://www.stnewhorizons.org/ai/events/groups/borg-first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=borg_first_contact&selectedEvent=borg_first_contact.255](https://www.stnewhorizons.org/events.html?namespace=borg_first_contact&selectedEvent=borg_first_contact.255)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `borg_first_contact` (faction: borg, category: misc, 1 events)
- **Title:** The Borg Threat (text key `borg_first_contact.255.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle3` ([image](https://www.stnewhorizons.org/pictures/borgBattle3.webp))
- **Source file:** `STH_borg_first_contact_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our explorers knew first contact to be a dangerous affair, but none could have predicted just how true this would be. In a violent assault, the \[From.Owner.GetName\] seized our vessel, landing a boarding party before emergency FTL could be engaged. Despite our crew's valiant efforts, the attackers - cybernetic aliens that moved with frightening coordination - were able to overwhelm our defenses.

Our visual feeds from within the ship have now cut off, but not before showing us the aliens surgically altering all the hostages they had taken, converting them into mindless, cybernetic drones themselves. We must assume that hostilities are inevitable when faced with a civilization that would act in such a manner.

**Condition** (this text is used if):

- **The owner:**
  - Does not have a drone authority

## Description variant 2 of 3

The part of us that considers threat assessments was sure from the start that encountering alien civilizations would be risky. This has proven correct with the case of one of our exploratory vessels, which was assaulted and boarded by the \[From.Owner.GetName\] before emergency FTL could be engaged.

Our assailants - a group of cybernetic aliens that moved with such coordination as to suggest a unified intelligence much like our own - managed to capture many of our menial drones and hijack their neural networks, transferring control to the aliens' own hive mind. This, together with their capture of our ship and all the technologies deployed there, has caused us to significantly increase our evaluation of the danger posed by them.

**Condition** (this text is used if):

- **The owner:**
  - Has a drone authority
  - Is not a Machine Empire

## Description variant 3 of 3

It was clear to our processors from the beginning that encountering alien civilizations would be risky. Our predictions have returned true in the case of one of our exploratory vessels, which was assaulted and boarded by the \[From.Owner.GetName\] before emergency FTL could be engaged.

Our assailants - a group of cybernetic organics that moved with coordination that suggested a unified intelligence much like our own - managed to capture many of our drones and reconfigure both their hardware and software to turn them against us. This, along with their capture of our ship and all the technologies deployed there, has caused us to significantly increase our assessment of the danger posed by these aliens.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Become hostile towards The source -> The owner

## Options (1)

1. How barbaric.

## Option 1 of 1: How barbaric.

Button text: How barbaric. (key `borg_first_contact.255.A`)

This button text is used if:

- **The owner:**
  - Is not homicidal
  - Is not Militarist
  - Is not Spiritualist
  - Is not Xenophobe

### Effects

- **If the following is true:**
  - **The source:**
    - First contact flag *"fleets_sent_mia"* is set
- **Then do:**
  - *Our other fleets in what appears to be their territory have sought safety by engaging emergency FTL.*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
