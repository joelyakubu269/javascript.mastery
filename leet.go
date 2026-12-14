package main

import "fmt"

func target(arr []int, target int) []int {
	index := []int{}
	for i := 0; i < len(arr); i++ {
		for j := i + 1; j < len(arr); j++ {
			if arr[i]+arr[j] == target {
				index = append(index, i, j)

			}
		}
	}
	return index
}

var nums = []int{2, 7, 11, 15}

func main() {
	index := target(nums, 9)
	fmt.Println(index)
}
