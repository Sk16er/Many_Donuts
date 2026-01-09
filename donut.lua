A = 0
B = 0
io.write("\27[2J")

while true do
  z = {}
  b = {}
  for i = 1,1760 do z[i]=0 b[i]=" " end

  for j=0,628,7 do
    for i=0,628,2 do
      c=math.sin(i)
      d=math.cos(j)
      e=math.sin(A)
      f=math.sin(j)
      g=math.cos(A)
      h=d+2
      D=1/(c*h*e+f*g+5)
      l=math.cos(i)
      m=math.cos(B)
      n=math.sin(B)
      t=c*h*g-f*e

      x=math.floor(40+30*D*(l*h*m-t*n))
      y=math.floor(12+15*D*(l*h*n+t*m))
      o=x+80*y+1
      N=math.floor(8*((f*e-c*d*g)*m-c*d*e-f*g-l*d*n))

      if y>0 and y<22 and x>0 and x<80 and D>z[o] then
        z[o]=D
        b[o]=string.sub(".,-~:;=!*#$@", math.max(N,1), math.max(N,1))
      end
    end
  end

  io.write("\27[H")
  for k=1,1760 do
    if k%80==1 then io.write("\n") else io.write(b[k]) end
  end
  A=A+0.04
  B=B+0.02
end
