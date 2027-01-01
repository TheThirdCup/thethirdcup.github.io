# Site analytics: what each event measures

The existing Umami loader runs only on `thethirdcup.org`. Local development and other hostnames do not load that tracker through this repository. The production configuration excludes the URL query string and fragment. Counts cover only events Umami receives; script blocking, network failures, and repeat actions mean counts are not a census or a count of unique people.

| Event | What it measures | What it does not establish |
| --- | --- | --- |
| `zodiac_find_submit` | A submit event reached the Zodiac form handler, before the app validates the date. | A valid date, a revealed result, or a generated card. Invalid and repeat submissions count. |
| `zodiac_card_generated` | The current Zodiac attempt successfully rendered a card preview in the open reveal dialog. | A PNG saved, copied, or shared. |
| `zodiac_download_click`, `tablemate_download_click` | A click on the corresponding save/download action; Zodiac reports it only when a card is ready. | The file was encoded, saved to disk, opened, or shared. |
| `zodiac_copy_image_success`, `zodiac_copy_wish_success` | The relevant browser clipboard write resolved successfully. | The image or wish was pasted or shared. |
| `tablemate_start`, `tablemate_complete` | Respectively, a click on the start button and a completed quiz whose result was shown. | A click on Start is not a completed quiz; completion does not establish that a place card was saved. |
| `yearbook_home_hero_open`, `yearbook_home_featured_open`, `yearbook_list_open`, `yearbook_home_featured_postcard`, `yearbook_list_postcard` | A click on this site that points to the external Yearbook or its postcard editor. | The external page loaded, a postcard was made, or any other downstream outcome. |

Report click and submit events as **attempts**, and generation, quiz completion, and clipboard-write events as the corresponding **in-page outcomes**. State the date range, production hostname, included pages or locales, and whether the figure counts events or distinct sessions. An event-count ratio is not a per-person conversion rate: actions can repeat, not every attempt is observed, and visitors can arrive at a destination without clicking a tracked link here. Do not treat a missing downstream signal as a failed action.

The activity code sends these programmatic events by name only: no birth date, nickname, quiz answers, result, card, or wish contents are attached. This document defines the existing signals; it does not add a tracker, emit events, or verify production receipt.
