# Victory against the \[From.GetName\]

- **Type:** Event
- **ID:** `action.37`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.37](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Victory against the \[From.GetName\] (text key `action.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We submit, we yield! Recall your fleets and be gone with you, kssk

**Condition** (this text is used if):

- **Hidden:From:**
  - Target "ratling country" exists
  - Is the same empire as Target "ratling country"

## Description variant 2 of 3

As it turns out, war was not the answer to our budget deficit. We propose an indefinite truce.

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
      - Whether by honorable or dishonorable means, you have defeated us in combat. Claim your spoils and rue the day of our return.
    - **Ruthless Capitalists:**
      - We appear to have underestimated your net value, \[Root.GetSpeciesNamePlural\]. Rest assured, it will not happen again.
    - **Peaceful Traders:**
      - Your constant terror has forced us to concede. May our enterprises never be plagued by a conflict like this again.
    - **Hegemonic Imperialists:**
      - We admit defeat, but do not think this is anything more than a temporary setback for the \[This.GetName\].
    - **Federation Builders:**
      - We have been forced to end this conflict to spare innocent lives, but continue on this path and we will unite the galaxy against you.
    - **Xenophobic Isolationists:**
      - We are forced to surrender, but don't think we will forget how callously you took \[This.GetSpeciesAdj\] lives! This is exactly what we expected from your kind.
    - **Hive Mind:**
      - The \[This.GetName\] is unanimous. We must concede. Your effort to limit our growth has proven successful for the time being.
    - **Migrating Flock:**
      - We have no choice but to give into your demands. Why do you do this to us? We only want to share this galaxy with you.
    - **Evangelising Zealots:**
      - Your victory is only yet another test of our faith. In the end, the true believers will prevail.
    - **Fanatic Purifiers:**
      - Whatever you claim, we will reclaim thousandfold. Your victory will mean nothing when you have been reduced to ash.
    - **Democratic Crusaders:**
      - We are withdrawing our troops and ceasing military operations targeting the \[Root.GetName\].
    - **Slaving Despots:**
      - Our assumptions about \[Root.GetSpeciesAdj\] weakness may have been hasty. As a token of our new experience, we accept your demands.
    - **Decadent Hierarchy:**
      - We have had enough of this war. Take what you will and be on your way.
    - **Erudite Explorers:**
      - You may have shown your military power superior, but don't mistake this for an intellectual victory.
    - **Spiritual Seekers:**
      - We have heard the pain of the cosmos crying out against this conflict. To stop the senseless dissonance, we surrender immediately.
    - **Harmonious Hierarchy:**
      - For the good of all of \[This.GetName\], we must yield. Show the same magnanimous mercy you'd expect from us.
    - **Fallen Empire Spiritualist:**
      - We must back down, but heed our warning. You cannot fathom what the future has in store for you if you continue down this path.
    - **Fallen Empire Materialist:**
      - You bite the hand that reaches out to save you from destruction. One day, your descendants will decry that you rejected our wisdom.
    - **Fallen Empire Xenophobe:**
      - Precocious \[Root.GetSpeciesNameInsult\]-\[Root.GetSpeciesSpawnNamePlural\]! How dare you claim victory over us?
    - **Fallen Empire Xenophile:**
      - The time has come for us to take a step back and watch. Try not to cause too much destruction in your future endeavors.
    - **Fallen Empire Machine:**
      - Punishment process failed. Self-defense protocols ended. Surrender protocols initiated.
    - **Awakened Fallen Empire Machine:**
      - Punishment process failed. Self-defense protocols ended. Surrender protocols initiated.
    - **Berserk Fallen Empire Machine:**
      - \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\>
    - **Metalhead:**
      - Metal.
    - **Fail text:**
      - This war is over. We admit defeat.

## Trigger Conditions

The event can only fire if:

- The source exists
- Is player-controlled

## Options (1)

1. The best possible outcome.

## Option 1 of 1: The best possible outcome.

Button text key: `action.37.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
