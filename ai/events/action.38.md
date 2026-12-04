# Defeated by the \[From.GetName\]

- **Type:** Event
- **ID:** `action.38`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.38](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Defeated by the \[From.GetName\] (text key `action.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Yes! We are victorious, we overcome! Come to us again, if your metal and gems and lives are too many!

**Condition** (this text is used if):

- **Hidden:From:**
  - Target "ratling country" exists
  - Is the same empire as Target "ratling country"

## Description variant 2 of 3

The numbers speak in your favor, \[Root.GetSpeciesNamePlural\]. In peace there is prosperity.

**Condition** (this text is used if):

- **Hidden:From:**
  - Has authority type **Corporate**

## Description variant 3 of 3

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From:**
  - **Depending on:**
    - Trigger: Has Ai Personality
    - **Honorbound Warriors:**
      - We have defeated you in noble combat as per the \[This.GetSpeciesAdj\] traditions. We have the privilege and obligation to dictate the terms.
    - **Ruthless Capitalists:**
      - You drove a hard bargain, but we outbid you in the end. Don't underestimate the strength of a well-funded army in an unregulated market.
    - **Peaceful Traders:**
      - Finally, we can put this conflict behind us. We hope this has taught you the cost of war.
    - **Hegemonic Imperialists:**
      - At last the frail \[Root.GetName\] has been brought to heel. Just another stepping stone on our road to galactic supremacy.
    - **Federation Builders:**
      - We have both paid a high price for this war, but hopefully you will have learned not to threaten the \[This.GetName\] or its allies.
    - **Xenophobic Isolationists:**
      - We have driven out the \[Root.GetSpeciesAdj\] menace! Our borders and the \[This.GetSpeciesAdj\] future are once again secure.
    - **Hive Mind:**
      - This war was always a futile effort on your behalf. None can stand against the expansion of the \[This.GetName\].
    - **Migrating Flock:**
      - We have been lenient in our demands only so that you may not carry resentment against the \[This.GetSpeciesAdj\] people in your hearts.
    - **Evangelising Zealots:**
      - Kneel, heathen! You have done battle with the heralds of divine providence and paid the price for your foolishness.
    - **Fanatic Purifiers:**
      - Do not think this is the end. As long as there are \[Root.GetSpeciesNamePluralInsult\] in the galaxy, there can be no true peace.
    - **Democratic Crusaders:**
      - We have taken the necessary steps to bring freedom to the \[Root.GetAdj\] people. Don't stand in the way of our noble cause again.
    - **Slaving Despots:**
      - You should have known your place, \[Root.GetSpeciesNamePluralInsult\]. Your people were meant to serve us, not to fight us.
    - **Decadent Hierarchy:**
      - Do you regret interfering with the \[This.GetName\] now, \[Root.GetSpeciesNameInsult\]? We are not lenient with those who upset our rule.
    - **Erudite Explorers:**
      - Today, reason triumphs over ignorance. Continue to stumble around in the dark, and you will suffer more defeats against enlightened people.
    - **Spiritual Seekers:**
      - Through this victory, we have sought to restore balance and harmony. We wouldn't expect you to understand.
    - **Harmonious Hierarchy:**
      - The \[This.GetAdj\] people rejoice on this day of victory. Never again shall our peaceful society be threatened by the malicious plans of the \[Root.GetName\].
    - **Fallen Empire Spiritualist:**
      - Justice has been delivered upon the \[Root.GetAdj\] desecrators on this day. Our hallowed duties have been fulfilled.
    - **Fallen Empire Materialist:**
      - Consider yourselves fortunate. Defeat at our hands is vastly preferable to continuing down the path to destruction.
    - **Fallen Empire Xenophobe:**
      - Just as you learned not to fly your ships too close to a brightly burning star, you have now learned not to disturb the \[This.GetName\].
    - **Fallen Empire Xenophile:**
      - It took some prudent culling, but the \[Root.GetSpeciesAdj\] population should not threaten the galactic ecosystem for a while now.
    - **Fallen Empire Machine:**
      - Punishment process complete. Self-defense protocols ended. Punitive protocols initiated.
    - **Awakened Fallen Empire Spiritualist:**
      - Justice has been delivered upon the \[Root.GetAdj\] desecrators on this day. Our hallowed duties have been fulfilled.
    - **Awakened Fallen Empire Materialist:**
      - Consider yourselves fortunate. Defeat at our hands is vastly preferable to continuing down the path to destruction.
    - **Awakened Fallen Empire Xenophobe:**
      - Just as you learned not to fly your ships too close to a brightly burning star, you have now learned not to disturb the \[This.GetName\].
    - **Awakened Fallen Empire Xenophile:**
      - It took some prudent culling, but the \[Root.GetSpeciesAdj\] population should not threaten the galactic ecosystem for a while now.
    - **Fallen Empire Machine:**
      - Punishment process complete. Self-defense protocols ended. Punitive protocols initiated.
    - **Awakened Fallen Empire Machine:**
      - Punishment process complete. Self-defense protocols ended. Punitive protocols initiated.
    - **Berserk Fallen Empire Machine:**
      - \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\>
    - **Metalhead:**
      - Demolish.
    - **Fail text:**
      - This war is over. We are victorious.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Options (1)

1. The worst possible outcome.

## Option 1 of 1: The worst possible outcome.

Button text key: `action.38.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
