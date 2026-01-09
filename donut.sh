A=0
B=0
printf "\033[2J"
while :; do
  z=($(yes 0 | head -n 1760))
  b=($(yes " " | head -n 1760))
  for ((j=0;j<628;j+=7)); do
    for ((i=0;i<628;i+=2)); do
      c=$(awk "BEGIN{print sin($i)}")
      d=$(awk "BEGIN{print cos($j)}")
      e=$(awk "BEGIN{print sin($A)}")
      f=$(awk "BEGIN{print sin($j)}")
      g=$(awk "BEGIN{print cos($A)}")
      h=$(awk "BEGIN{print $d+2}")
      D=$(awk "BEGIN{print 1/($c*$h*$e+$f*$g+5)}")
      l=$(awk "BEGIN{print cos($i)}")
      m=$(awk "BEGIN{print cos($B)}")
      n=$(awk "BEGIN{print sin($B)}")
      t=$(awk "BEGIN{print $c*$h*$g-$f*$e}")
      x=$(awk "BEGIN{print int(40+30*$D*($l*$h*$m-$t*$n))}")
      y=$(awk "BEGIN{print int(12+15*$D*($l*$h*$n+$t*$m))}")
      o=$((x+80*y))
      if ((y>0&&y<22&&x>0&&x<80)); then
        b[o]="@"
      fi
    done
  done
  printf "\033[H"
  for ((k=0;k<1760;k++)); do
    ((k%80==0)) && printf "\n" || printf "%s" "${b[k]}"
  done
  A=$(awk "BEGIN{print $A+0.04}")
  B=$(awk "BEGIN{print $B+0.02}")
  sleep 0.03
done
