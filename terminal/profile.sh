# Sourced by BusyBox ash after the portfolio files are in place.
export HOME=/home/toaster TERM=xterm
cd "$HOME"
hostname panther
PS1='toaster@panther:\w$ '
trap 'printf "\033]777;toaster-exit\007"' EXIT

about() { cat "$HOME/about.txt"; }
projects() { ls -1 "$HOME/projects"; }
steve() {
  echo 'Thanks, Steve!'
  echo 'Steve Burke / Gamers Nexus'
  echo 'Before you blame the thermals, run the benchmark again.'
  echo 'See ~/research/dorky-benchmarks.txt'
}
neofetch() {
  printf '%-17s  %s\n' \
    '    )  )' 'toaster@panther' \
    '    _________' 'ToasterOS / Buildroot' \
    '   /_==_==__/\' "$(uname -sr)" \
    '  |         | |' "$(head -1 /proc/meminfo)"
  printf '%s\n' '  |  TOAST  |o|' '  |_________|/' '    |_| |_|'
}
coffee() {
  for steam in '  ( (' '   ) )' '  ( ('; do
    printf '\r%s' "$steam"
    sleep 0.2
  done
  printf '\n .-----.\n |     |)\n |_____|\n'
}
sudo() {
  if [ "$*" = 'make me a sandwich' ]; then
    echo 'Okay.  🥪'
  else
    echo 'Already root inside this disposable VM.'
  fi
}
echo TOASTER_READY
printf '\033[1;36mWelcome to ToasterOS.\033[0m\n'
echo 'Made with love and gratitude in California'
echo
echo 'Try about, projects, neofetch or coffee.'
echo 'Type exit to close this session.'
echo
