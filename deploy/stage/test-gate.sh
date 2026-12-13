#!/usr/bin/env bash
# Checks the stage login on a running server:
#
#   STAGE_LOGIN=… STAGE_PASSWORD=… deploy/stage/test-gate.sh <base-url> [extra curl args]
#
# Used by CI against Apache + PHP in Docker and, after every stage deploy,
# against stage.expert-center.kz itself.
set -euo pipefail
base=${1:?usage: test-gate.sh <base-url> [curl args]}
shift
extra=("$@")
: "${STAGE_LOGIN:?}" "${STAGE_PASSWORD:?}"

fail() { echo "FAIL: $*" >&2; exit 1; }
# Prints the response headers (lower-cased names) and then the body.
fetch() { curl -sS --max-time 30 -D - "${extra[@]}" "$@"; }
code_of() { head -1 <<<"$1" | awk '{print $2}'; }
header_of() { grep -i "^$2:" <<<"$1" | head -1 | cut -d' ' -f2- | tr -d '\r'; }
sign_in() { # <password> <next>
  printf '%s' "$1" | fetch -X POST "$base/login.php" --data-urlencode "login=$STAGE_LOGIN" \
    --data-urlencode "password@-" --data-urlencode "next=$2"
}

r=$(fetch "$base/")
[[ $(code_of "$r") == 302 && $(header_of "$r" location) == *"/login.php?next="* ]] || fail "/ without the cookie must lead to the login page"
r=$(fetch "$base/kz/")
[[ $(header_of "$r" location) == *"/login.php?next="*kz* ]] || fail "/kz/ must lead to the login page and back"
r=$(fetch "$base/stage-auth.config.php")
[[ $(code_of "$r") != 200 && $r != *"'token'"* ]] || fail "the settings file must not be readable"

r=$(fetch "$base/login.php")
[[ $(code_of "$r") == 200 && $r == *'name="password"'* ]] || fail "the login page must answer with the form"
[[ $r != *'<?php'* && $r != *"stage-auth.config"* ]] || fail "PHP is not running: the page shows its source"
[[ $r == *"url('/assets/onest-"* ]] || fail "the login page must load the site's font"
[[ $r == *'lang="ru"'* && $r == *'Вход для просмотра'* && $r == *'aria-label="Қазақша"'* ]] || fail "the login page must be in Russian with the language switcher"
r=$(fetch "$base/login.php?next=/kz/")
[[ $r == *'lang="kk"'* && $r == *'Көру үшін кіру'* && $r == *'name="lang" value="kk"'* ]] || fail "from /kz/ the login page must be in Kazakh"
r=$(fetch "$base/login.php?lang=kk&next=/")
[[ $r == *'Көру үшін кіру'* && $r == *'name="next" value="/kz/"'* ]] || fail "switching to Kazakh must also lead back to the Kazakh site"
r=$(fetch "$base/login.php?lang=ru&next=/kz/")
[[ $r == *'Вход для просмотра'* && $r == *'name="next" value="/"'* ]] || fail "switching to Russian must lead back to the Russian site"
[[ $(code_of "$(fetch "$base/favicon.svg")") == 200 ]] || fail "the icon must stay open for the login page"
[[ $(code_of "$(fetch "$base/media/hero.webp")") == 200 ]] || fail "the background must stay open for the login page"

r=$(sign_in 'not the password' /)
[[ $(code_of "$r") == 401 && $r == *'Неверный логин или пароль'* ]] || fail "a wrong password must be refused"

r=$(sign_in "$STAGE_PASSWORD" //evil.example)
[[ $(header_of "$r" location) == / ]] || fail "a foreign address after login must turn into /"
r=$(sign_in "$STAGE_PASSWORD" /kz/)
[[ $(code_of "$r") == 303 && $(header_of "$r" location) == /kz/ ]] || fail "the right password must lead back to the page asked for"
cookie=$(header_of "$r" set-cookie | cut -d';' -f1)
[[ $cookie == ec_stage=* ]] || fail "the login must set the session cookie"
attrs=$(header_of "$r" set-cookie)
[[ $attrs == *[Hh]ttp[Oo]nly* && $attrs == *[Ss]ecure* ]] || fail "the session cookie must be HttpOnly and Secure"

r=$(fetch -H "Cookie: $cookie" "$base/")
[[ $(code_of "$r") == 200 && $r == *'lang="ru"'* ]] || fail "with the cookie / must show the site"
r=$(fetch -H "Cookie: $cookie" "$base/kz/")
[[ $(code_of "$r") == 200 && $r == *'lang="kk"'* ]] || fail "with the cookie /kz/ must show the Kazakh site"
r=$(fetch -H "Cookie: $cookie" "$base/stage-auth.config.php")
[[ $(code_of "$r") == 403 ]] || fail "the settings file must be denied even after login"
r=$(fetch -H "Cookie: $cookie" "$base/login.php")
[[ $(code_of "$r") == 303 ]] || fail "the login page must let a signed-in visitor straight through"
r=$(fetch -H "Cookie: ec_stage=forged" "$base/")
[[ $(code_of "$r") == 302 ]] || fail "a forged cookie must not open the site"

echo "Stage login works on $base"
