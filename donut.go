package main

import (
	"fmt"
	"math"
	"time"
)

func main() {
	A, B := 0.0, 0.0
	fmt.Print("\x1b[2J")
	for {
		z := make([]float64, 1760)
		b := make([]byte, 1760)
		for i := range b {
			b[i] = ' '
		}

		for j := 0; j < 628; j += 7 {
			for i := 0; i < 628; i += 2 {
				c := math.Sin(float64(i))
				d := math.Cos(float64(j))
				e := math.Sin(A)
				f := math.Sin(float64(j))
				g := math.Cos(A)
				h := d + 2
				D := 1 / (c*h*e + f*g + 5)
				l := math.Cos(float64(i))
				m := math.Cos(B)
				n := math.Sin(B)
				t := c*h*g - f*e

				x := int(40 + 30*D*(l*h*m-t*n))
				y := int(12 + 15*D*(l*h*n+t*m))
				o := x + 80*y
				N := int(8 * ((f*e-c*d*g)*m - c*d*e - f*g - l*d*n))

				if y > 0 && y < 22 && x > 0 && x < 80 && D > z[o] {
					z[o] = D
					b[o] = ".,-~:;=!*#$@"[max(N, 0)]
				}
			}
		}

		fmt.Print("\x1b[H")
		for i := 0; i < 1760; i++ {
			if i%80 == 0 {
				fmt.Print("\n")
			} else {
				fmt.Printf("%c", b[i])
			}
		}
		A += 0.04
		B += 0.02
		time.Sleep(30 * time.Millisecond)
	}
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
