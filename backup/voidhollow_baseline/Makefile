CXX := g++
CXXFLAGS := -std=c++17 -O2 -Wall -Wextra -Werror -Isrc
LDFLAGS := -ldl

TARGET := voidhollow
SRCS := src/main.cpp

all: $(TARGET)

$(TARGET): $(SRCS) src/*.hpp
	$(CXX) $(CXXFLAGS) $(SRCS) -o $(TARGET) $(LDFLAGS)

assets:
	python3 tools/generate_art.py
	python3 tools/generate_audio.py

clean:
	rm -f $(TARGET)

.PHONY: all assets clean
