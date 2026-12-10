CXX := g++
CXXFLAGS := -std=c++17 -O2 -Wall -Wextra -Werror -Igame/src
LDFLAGS := -ldl

all: build/kagetsuru

build/kagetsuru: game/src/main.cpp game/src/*.hpp
	mkdir -p build
	$(CXX) $(CXXFLAGS) game/src/main.cpp -o build/kagetsuru $(LDFLAGS)

test: tests/test_kagetsuru.cpp game/src/*.hpp
	mkdir -p build
	$(CXX) $(CXXFLAGS) tests/test_kagetsuru.cpp -o build/test_kagetsuru $(LDFLAGS)
	./build/test_kagetsuru

clean:
	rm -rf build/*

.PHONY: all test clean
