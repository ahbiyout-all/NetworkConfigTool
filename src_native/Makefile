# ==============================================================================
# Makefile for WinNetCoreNative.dll (Cross-compile / Windows MinGW)
# ==============================================================================

CC ?= x86_64-w64-mingw32-gcc
CFLAGS = -O3 -Wall -Wextra -shared -DWINNETCORE_EXPORTS
LIBS = -lws2_32 -liphlpapi -ladvapi32 -lkernel32 -s

TARGET = WinNetCoreNative.dll
SRCS = win_net_core.c
OBJS = $(SRCS:.c=.o)

all: $(TARGET)

$(TARGET): $(SRCS)
	$(CC) $(CFLAGS) -o $@ $^ $(LIBS)

clean:
	rm -f $(TARGET) *.o

.PHONY: all clean
