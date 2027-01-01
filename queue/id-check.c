// Supplemental tests for the portfolio. Link to the Lab 4 queue interface.
#include "bounded_buffer.h"
#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include <assert.h>
#define N 100003
#define WORKERS 4
static int output[N];
static int mode;
static bb_mutexcv_t *cv;
static bb_sem_t *semq;
static void put(int x) {
    if (mode) bb_sem_produce(semq, x); else bb_mutexcv_produce(cv, x);
}
static int take(void) {
    return mode ? bb_sem_consume(semq) : bb_mutexcv_consume(cv);
}
static void *produce(void *arg) {
    for (int i = *(int*)arg; i < N; i += WORKERS) put(i);
    return NULL;
}
static void *consume(void *arg) {
    for (int i = *(int*)arg; i < N; i += WORKERS) output[i] = take();
    return NULL;
}
static void check(int capacity) {
    if (mode) {semq=bb_sem_init(capacity); assert(semq);}
    else {cv=bb_mutexcv_init(capacity); assert(cv);}
    // Sequential reference check with both indices wrapping around.
    for (int i=0; i<capacity; i++) put(i);
    for (int i=0; i<10000; i++) {int value=take(); assert(value==i); put(i+capacity);}
    for (int i=0; i<capacity; i++) {int value=take(); assert(value==10000+i);}
    int id[WORKERS];
    pthread_t p[WORKERS], c[WORKERS];
    for(int i=0;i<WORKERS;i++){
        id[i]=i;
        if(pthread_create(&p[i],NULL,produce,&id[i]) || pthread_create(&c[i],NULL,consume,&id[i])) abort();
    }
    for(int i=0;i<WORKERS;i++)
        if(pthread_join(p[i],NULL) || pthread_join(c[i],NULL)) abort();
    unsigned char seen[N]={0};
    int duplicates=0, invalid=0, missing=0;
    for(int i=0;i<N;i++){
        int x=output[i];
        if(x<0 || x>=N) invalid++;
        else if(seen[x]) duplicates++;
        else seen[x]=1;
    }
    for(int i=0;i<N;i++) if(!seen[i]) missing++;
    printf("%s capacity=%d items=%d missing=%d duplicate=%d invalid=%d sequential_fifo=PASS\n",
           mode?"sem":"cv",capacity,N,missing,duplicates,invalid);
    if(duplicates || invalid || missing) abort();
    if(mode) bb_sem_destroy(semq); else bb_mutexcv_destroy(cv);
}
int main(void) {
    for(mode=0;mode<2;mode++) {check(1);check(3);check(100);}
}
